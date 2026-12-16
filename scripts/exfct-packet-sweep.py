import glob
import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

PATCHES_FILE = ROOT / "audit-packets" / "legal-patches.json"
REPORT_DIR = ROOT / "audit-packets"
REPORT_DIR.mkdir(exist_ok=True)

def classify_guard(token: str):
    clean = token.strip("\"'`(),;:")
    if re.search(r"https?://\S+", clean) or clean in {"connect.rtfct.net", "cloud.rtfct.net"}:
        return "url"
    if re.search(r"[\w.+-]+@[\w.-]+", clean):
        return "email"
    if re.search(r"\S*\.md\b", clean):
        return "slug"
    if clean == "rtfct-vanguard":
        return "webhook-legacy"
    if clean == "exfct-contact":
        return "webhook-current"
    return None

def extract_token(text: str, start: int, end: int) -> str:
    left = start
    while left > 0 and not text[left - 1].isspace():
        left -= 1
    right = end
    while right < len(text) and not text[right].isspace():
        right += 1
    return text[left:right]

SWEEP_RULES = [
    ("NM-01", re.compile(r"CIVITAS GROUP LLC \(doing business as RTFCT\)"), "CIVITAS GROUP LLC d/b/a EXFCT"),
    ("NM-02", re.compile(r"CIVITAS: Verified legal intelligence"), "Regulation Registry: Statutory intelligence with citations to primary sources"),
    ("NM-03", re.compile(r"Civitas Registry"), "Regulation Registry"),
    ("NM-04", re.compile(r"Open Evidence Standard \(OES\)"), "exfct Cryptographic Attestation Record (CAR) standard"),
    ("NM-05", re.compile(r"Sidecar Capture"), "Record capture"),
    ("NM-06", re.compile(r"Verified Ledger Technology"), "Verified Ledger Trail"),
    ("NM-07", re.compile(r"rtfct-policy-wave"), "exfct-policy-wave"),
    ("NM-08", re.compile(r"Sovereign Vault", re.IGNORECASE), "VLT"),
    ("NM-09", re.compile(r"\ban Clearance\b"), "a Clearance"),
    ("NM-10", re.compile(r"Powered by RTFCT"), "Powered by EXFCT"),
    ("NM-11", re.compile(r"\bInterceptor\b"), "Clearance"),
    ("NM-11b", re.compile(r"\binterceptor\b"), "clearance"),
    ("NM-12", re.compile(r"\bForge\b"), "VLT"),
    ("NM-13", re.compile(r"\bRTFCT\b"), "EXFCT"),
    ("NM-14", re.compile(r"\brtfct\b"), "exfct"),
    ("GW-01", re.compile(r"\bGateway\b"), None),
]

MASTER_RESIDUAL_PATTERN = re.compile(
    r"\bRTFCT\b|\brtfct\b|\bRtfct\b|\bForge\b|\bInterceptor\b|\binterceptor\b"
    r"|(?i:sovereign\s+vault)|(?i:civitas\s+registry)|\bOES\b"
    r"|(?i:sidecar\s+capture)|(?i:verified\s+ledger\s+technology)|(?i:an\s+clearance)"
)

LEGAL_FIGURE_PATTERNS = [
    re.compile(r"\$1\.5M"),
    re.compile(r"\$100K per violation"),
    re.compile(r"(?:EUR|€)\s?10M or 10%"),
    re.compile(r"Article 6 \(risk management\)"),
    re.compile(r"Annex I/III"),
    re.compile(r"(?i:permanent record)"),
    re.compile(r"\$50,000 per violation"),
    re.compile(r"\$10K per incident"),
    re.compile(r"(?i:uncapped)"),
    re.compile(r"2024 CFPB circular"),
    re.compile(r"not yet final"),
    re.compile(r"(?:18 USC 1526|§\s?1526)"),
    re.compile(r"(?i:guarantee[sd]?\s(?:it|compliance))"),
]

REVIEW_PATTERNS = [
    re.compile(r"(?i:\bprevents\b)"),
    re.compile(r"(?i:\bguarantees?\b)"),
    re.compile(r"80% of healthcare providers"),
    re.compile(r"100% (?:pass rate|compliance)"),
    re.compile(r"\$8M saved|\$1\.2M saved"),
]

def get_target_files():
    patterns = [
        "app/**/*.tsx",
        "components/**/*.tsx",
        "content/**/*",
        "data/**/*",
        "lib/plans.ts",
        "lib/exposure.ts",
        "lib/frame.ts",
    ]
    files = set()
    for pat in patterns:
        for f in glob.glob(pat, recursive=True):
            if os.path.isfile(f):
                files.add(f)
    return sorted(files)

def resolve_path(rel_path: str) -> str:
    if os.path.isfile(rel_path):
        return rel_path
    if os.path.isfile(f"app/{rel_path}"):
        return f"app/{rel_path}"
    if os.path.isfile(f"app/(marketing)/{rel_path}"):
        return f"app/(marketing)/{rel_path}"
    return rel_path

def main():
    if not PATCHES_FILE.exists():
        print(f"ERROR: Missing {PATCHES_FILE}.")
        sys.exit(1)

    patches = json.loads(PATCHES_FILE.read_text())
    report = {
        "patches_applied": [],
        "patches_already_applied": [],
        "patches_drifted": [],
        "advisory_queue": [],
        "nomenclature_delegated": [],
        "cleanup_queue": [],
        "sweep_replacements_per_rule": {r[0]: 0 for r in SWEEP_RULES},
        "allowlist_hits": [],
        "manual_rewrite_queue": [],
        "residual_violations": [],
        "legal_residuals": [],
        "review_flags": [],
    }

    for patch in patches:
        pid = patch["id"]
        ptype = patch.get("type", "exact")
        target = resolve_path(patch["file"])
        find_str = patch.get("find")
        repl_str = patch.get("replace")
        expected = patch.get("expected")
        optional = bool(patch.get("optional", False))

        if ptype == "advisory":
            found_count = None
            if find_str and os.path.isfile(target):
                found_count = Path(target).read_text().count(find_str)
            report["advisory_queue"].append({
                "id": pid, "file": target, "find": find_str, "found": found_count, "note": patch.get("note", "")
            })
            continue

        if ptype == "nomenclature":
            report["nomenclature_delegated"].append({
                "id": pid, "file": target, "sweep_rule": patch.get("sweep_rule")
            })
            continue

        if ptype == "cleanup":
            report["cleanup_queue"].append({
                "id": pid, "file": patch["file"], "note": patch.get("note", "")
            })
            continue

        if not os.path.isfile(target):
            report["patches_drifted"].append({"id": pid, "file": target, "reason": "FILE_MISSING"})
            continue

        body = Path(target).read_text()
        n_find = body.count(find_str)
        n_done = body.count(repl_str)

        if expected is None:
            if n_find >= 1:
                Path(target).write_text(body.replace(find_str, repl_str))
                report["patches_applied"].append({"id": pid, "file": target, "count": n_find})
            elif n_done >= 1:
                report["patches_already_applied"].append({"id": pid, "file": target, "count": n_done})
            elif optional:
                report["patches_already_applied"].append({"id": pid, "file": target, "note": "optional_zero_match"})
            else:
                report["patches_drifted"].append({"id": pid, "file": target, "expected": ">=1", "found": 0})
            continue

        if n_find == expected:
            Path(target).write_text(body.replace(find_str, repl_str))
            report["patches_applied"].append({"id": pid, "file": target, "count": n_find})
        elif n_find == 0 and (n_done == expected or optional):
            report["patches_already_applied"].append({"id": pid, "file": target})
        else:
            report["patches_drifted"].append({
                "id": pid, "file": target, "expected": expected, "found": n_find, "already_done": n_done
            })

    for fpath in get_target_files():
        body = Path(fpath).read_text()
        orig = body
        for rule_id, pattern, replacement in SWEEP_RULES:
            def _sub(match, rid=rule_id, repl=replacement, fp=fpath, src=body):
                tok = extract_token(src, match.start(), match.end())
                guard = classify_guard(tok)
                if guard is not None:
                    report["allowlist_hits"].append({"rule": rid, "file": fp, "token": tok, "guard": guard})
                    return match.group(0)
                if rid == "GW-01":
                    report["manual_rewrite_queue"].append({"file": fp, "context": tok})
                    return match.group(0)
                report["sweep_replacements_per_rule"][rid] += 1
                return repl

            body = pattern.sub(_sub, body)
        if body != orig:
            Path(fpath).write_text(body)

    for fpath in get_target_files():
        body = Path(fpath).read_text()
        for m in MASTER_RESIDUAL_PATTERN.finditer(body):
            tok = extract_token(body, m.start(), m.end())
            if classify_guard(tok) is None:
                report["residual_violations"].append({"file": fpath, "hit": m.group(0), "token": tok})

        for pat in LEGAL_FIGURE_PATTERNS:
            for m in pat.finditer(body):
                report["legal_residuals"].append({"file": fpath, "pattern": pat.pattern, "hit": m.group(0)})

        for pat in REVIEW_PATTERNS:
            for m in pat.finditer(body):
                report["review_flags"].append({"file": fpath, "pattern": pat.pattern, "hit": m.group(0)})

    out_report = REPORT_DIR / "sweep-verification-report.json"
    out_report.write_text(json.dumps(report, indent=2))

    accounted = (
        len(report["patches_applied"])
        + len(report["patches_already_applied"])
        + len(report["patches_drifted"])
        + len(report["advisory_queue"])
        + len(report["nomenclature_delegated"])
        + len(report["cleanup_queue"])
    )

    print("=== EXFCT SWEEP SUMMARY ===")
    print(f"Total manifest entries:        {len(patches)} (Accounted: {accounted})")
    print(f"Legal patches applied:         {len(report['patches_applied'])}")
    print(f"Legal patches already applied: {len(report['patches_already_applied'])}")
    print(f"Legal patches drifted:         {len(report['patches_drifted'])}")
    print(f"Advisory items queued:         {len(report['advisory_queue'])}")
    print(f"Nomenclature delegated:        {len(report['nomenclature_delegated'])}")
    print(f"Cleanup items queued:          {len(report['cleanup_queue'])}")
    print(f"Residual token violations:     {len(report['residual_violations'])}")
    print(f"Legal-figure residuals:        {len(report['legal_residuals'])}")
    print(f"Gateway manual queue items:    {len(report['manual_rewrite_queue'])}")
    print(f"Review-only flags:             {len(report['review_flags'])}")
    print(f"Full report written to:        {out_report}")

    passed = (
        accounted == len(patches)
        and len(report["patches_drifted"]) == 0
        and len(report["residual_violations"]) == 0
        and len(report["legal_residuals"]) == 0
    )
    sys.exit(0 if passed else 1)

if __name__ == "__main__":
    main()