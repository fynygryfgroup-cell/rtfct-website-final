/**
 * Replication gap check (daily cron). A record sealed into a tenant's primary vault
 * is indexed in that tenant's D1 (`rtfct-tnt-*`, table `records`). It counts as
 * replicated only when rtfct-core `replication_status` has a row for it with both
 * mirrors written and no error. Anything else in the window is a gap and is pushed
 * to the ntfy topic rtfct-watchdog uses, so it reaches Anthony's phone, and reported
 * to sovereign-watchtower (monitor rtfct-replication-gap), whose EXFCT BACKUPS chain
 * glows the replication hop when a tenant has gaps or the check stops running.
 */
const CF_API = "https://api.cloudflare.com/client/v4";
const TENANT_DB = /^rtfct-tnt-[a-z0-9-]+$/;
const IN_CHUNK = 90;

export interface GapEnv {
  DB: D1Database;
  CF_API_TOKEN?: string;
  CF_ACCOUNT_ID: string;
  NTFY_TOPIC?: string;
  GAP_GRACE_MINUTES?: string;
  GAP_WINDOW_HOURS?: string;
  WATCHTOWER_URL?: string;
  WATCHTOWER_REPORT_TOKEN?: string;
}

export type Gap = { tenantDb: string; missing: string[]; errored: string[] };

async function cf<T>(env: GapEnv, path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${CF_API}${path}`, {
    ...init,
    headers: { authorization: `Bearer ${env.CF_API_TOKEN}`, "content-type": "application/json" },
  });
  const d = (await res.json()) as { success: boolean; result: T; errors?: unknown };
  if (!d.success) throw new Error(`cloudflare ${path}: ${JSON.stringify(d.errors)}`);
  return d.result;
}

export async function tenantDbs(env: GapEnv): Promise<{ name: string; uuid: string }[]> {
  const out: { name: string; uuid: string }[] = [];
  for (let page = 1; ; page++) {
    const r = await cf<{ name: string; uuid: string }[]>(env, `/accounts/${env.CF_ACCOUNT_ID}/d1/database?name=rtfct-tnt-&per_page=100&page=${page}`);
    out.push(...r.filter((d) => TENANT_DB.test(d.name)));
    if (r.length < 100) return out;
  }
}

/** Splits record ids into replicated / errored / missing against replication_status. */
export async function classify(db: D1Database, ids: string[]): Promise<{ missing: string[]; errored: string[] }> {
  const ok = new Set<string>();
  const seen = new Set<string>();
  for (let i = 0; i < ids.length; i += IN_CHUNK) {
    const part = ids.slice(i, i + IN_CHUNK);
    const { results } = await db
      .prepare(
        `SELECT record_id, MAX(mirror_cf_alpha = 1 AND mirror_b2_offsite = 1 AND error_message IS NULL) AS ok
           FROM replication_status WHERE record_id IN (${part.map(() => "?").join(",")}) GROUP BY record_id`,
      )
      .bind(...part)
      .all<{ record_id: string; ok: number }>();
    for (const r of results) {
      seen.add(r.record_id);
      if (r.ok) ok.add(r.record_id);
    }
  }
  return {
    missing: ids.filter((id) => !seen.has(id)),
    errored: ids.filter((id) => seen.has(id) && !ok.has(id)),
  };
}

export async function findGaps(env: GapEnv, nowMs = Date.now()): Promise<Gap[]> {
  const grace = (Number(env.GAP_GRACE_MINUTES) || 30) * 60_000;
  const window = (Number(env.GAP_WINDOW_HOURS) || 48) * 3_600_000;
  const from = new Date(nowMs - window).toISOString();
  const to = new Date(nowMs - grace).toISOString();
  const gaps: Gap[] = [];
  for (const t of await tenantDbs(env)) {
    const q = await cf<{ results: { record_id: string }[] }[]>(env, `/accounts/${env.CF_ACCOUNT_ID}/d1/database/${t.uuid}/query`, {
      method: "POST",
      body: JSON.stringify({ sql: "SELECT record_id FROM records WHERE created_at >= ? AND created_at < ?", params: [from, to] }),
    });
    const ids = q[0]?.results.map((r) => r.record_id) ?? [];
    if (!ids.length) continue;
    const c = await classify(env.DB, ids);
    if (c.missing.length || c.errored.length) gaps.push({ tenantDb: t.name, ...c });
  }
  return gaps;
}

export function alertText(gaps: Gap[]): string {
  const lines = gaps.map((g) => `${g.tenantDb}: ${g.missing.length} never replicated, ${g.errored.length} failed`);
  return `RTFCT replication gap\n${lines.join("\n")}`;
}

export async function runGapCheck(env: GapEnv): Promise<Gap[]> {
  let gaps: Gap[];
  try {
    if (!env.CF_API_TOKEN) throw new Error("CF_API_TOKEN not set");
    gaps = await findGaps(env);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    await notify(env, "RTFCT replication gap check FAILED", msg);
    await report(env, "failure", [{ name: "check-ran", ok: false, value: msg.slice(0, 300) }]);
    throw e;
  }
  if (gaps.length) await notify(env, "RTFCT replication gap", alertText(gaps));
  await report(env, gaps.length ? "failure" : "success", reportAssertions(gaps));
  console.log("gap check", JSON.stringify(gaps.map((g) => ({ db: g.tenantDb, missing: g.missing.length, errored: g.errored.length }))));
  return gaps;
}

async function notify(env: GapEnv, title: string, text: string): Promise<void> {
  if (!env.NTFY_TOPIC) {
    console.error("NTFY_TOPIC not set:", title, text);
    return;
  }
  await fetch(`https://ntfy.sh/${encodeURIComponent(env.NTFY_TOPIC)}`, {
    method: "POST",
    headers: { Title: title, Priority: "high", Tags: "warning" },
    body: text.slice(0, 3800),
  });
}

type Assertion = { name: string; ok: boolean; value?: unknown };

/** `replicated` proves the hop as a whole; one `replicated:<tenant db>` per tenant with gaps says where. */
export function reportAssertions(gaps: Gap[]): Assertion[] {
  return [
    { name: "check-ran", ok: true },
    { name: "replicated", ok: gaps.length === 0, value: gaps.length ? "gaps" : "none" },
    ...gaps.map((g) => ({ name: `replicated:${g.tenantDb}`, ok: false, value: { missing: g.missing.length, errored: g.errored.length } })),
  ];
}

async function report(env: GapEnv, outcome: "success" | "failure", assertions: Assertion[]): Promise<void> {
  if (!env.WATCHTOWER_URL || !env.WATCHTOWER_REPORT_TOKEN) return;
  try {
    const res = await fetch(`${env.WATCHTOWER_URL.replace(/\/$/, "")}/api/v1/report`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-watchtower-token": env.WATCHTOWER_REPORT_TOKEN },
      body: JSON.stringify({ monitor: "rtfct-replication-gap", outcome, assertions }),
    });
    if (!res.ok) console.error("watchtower report", res.status, await res.text());
  } catch (e) {
    console.error("watchtower report failed", e);
  }
}
