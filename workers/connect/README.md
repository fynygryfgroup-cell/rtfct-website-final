# rtfct-connect

Unified sovereign Cloudflare Worker for the RTFCT Connect service (RFT-98,
HOMECOMING Phase 2). This is the **skeleton** — bindings, routing, health, and
docs are wired; the 11 backend modules are placeholder routers until their
audited archives land in R2 (`rtfct-core-archive`) and are integrated.

## Layout

- `src/index.ts` — Hono app: sovereign-node header, `/`, `/health`, `/docs`,
  `/openapi.json`, and module mounting.
- `src/modules/registry.ts` — the Phase B module → prefix map.
- `src/modules/pending.ts` — placeholder router factory (`501 not_integrated`,
  plus a per-module `/health`).
- `src/env.ts` — `Env` bindings type.
- `wrangler.toml` — account, D1/R2 bindings, and `connect.rtfct.net` domain.

## Module map (Phase B)

| Prefix         | Module         |
| -------------- | -------------- |
| `/gateway`     | Gateway        |
| `/evidence`    | Evidence       |
| `/interceptor` | Interceptor    |
| `/msa`         | MSA            |
| `/commitment`  | Commitment     |
| `/triage`      | Triage         |

Modules discovered in the archives get appended to `modules` in
`registry.ts`; swap each `pendingModule(...)` for the integrated router.

## Bindings

- D1 `DB` → `rtfct-core` (`503cab42-40f2-4bdd-b170-663742c5f62e`)
- R2 `VAULT_COMMUNITY` / `VAULT_FORENSIC` / `VAULT_INTERCEPTOR`
- R2 `CORE_ARCHIVE` → `rtfct-core-archive` (source zips)

## Deploy — BLOCKED

Deployment targets the Civitas account (`a68c761a…`). The current MCP token
cannot reach it; the Civitas Cloudflare API token is required:

```
export CLOUDFLARE_API_TOKEN="$CIVITAS_CLOUDFLARE_API_TOKEN"
export CLOUDFLARE_ACCOUNT_ID="$CIVITAS_CLOUDFLARE_ACCOUNT_ID"
npm install
npm run deploy
```

## Local

```
npm install
npm run typecheck
npm run dev
```
