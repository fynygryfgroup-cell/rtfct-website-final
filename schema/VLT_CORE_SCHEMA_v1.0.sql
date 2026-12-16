-- EXFCT VLT CORE SCHEMA v1.1
-- D1 SQLite Compatible

CREATE TABLE IF NOT EXISTS customers (
    customer_id         TEXT PRIMARY KEY,
    org_name            TEXT NOT NULL,
    org_slug            TEXT NOT NULL UNIQUE,
    tier                TEXT NOT NULL CHECK(tier IN ('community_s','community_m','community_l','forensic','dedicated','sovereign_vault','interceptor')),
    lago_customer_id    TEXT,
    retention_class     TEXT NOT NULL CHECK(retention_class IN ('standard_1095d','extended_2555d','sovereign_indefinite')),
    jurisdiction        TEXT NOT NULL,
    active_policy_id    TEXT,
    created_at          INTEGER NOT NULL,
    vault_anchor_seed   TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_systems (
    system_id           TEXT PRIMARY KEY,
    customer_id         TEXT NOT NULL REFERENCES customers(customer_id),
    system_name         TEXT NOT NULL,
    model_provider      TEXT NOT NULL,
    model_version       TEXT NOT NULL,
    endpoint_url        TEXT,
    system_status       TEXT NOT NULL CHECK(system_status IN ('active','paused','decommissioned')),
    interceptor_bound   INTEGER NOT NULL DEFAULT 0,
    created_at          INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS vlt_records (
    record_id           TEXT PRIMARY KEY,
    epoch_timestamp     INTEGER NOT NULL,
    vault_anchor        TEXT NOT NULL UNIQUE,
    previous_anchor     TEXT,
    inference_hash      TEXT NOT NULL,
    customer_id         TEXT NOT NULL REFERENCES customers(customer_id),
    system_id           TEXT NOT NULL REFERENCES ai_systems(system_id),
    tier_at_capture     TEXT NOT NULL,
    retention_class     TEXT NOT NULL,
    policy_matrix_version TEXT NOT NULL,
    jurisdiction_tag    TEXT NOT NULL,
    artifact_type       TEXT NOT NULL CHECK(artifact_type IN ('inference','block','audit','export')),
    encrypted_payload_ref TEXT NOT NULL,
    payload_size_bytes  INTEGER NOT NULL,
    interceptor_decision TEXT CHECK(interceptor_decision IN ('allowed','blocked','flagged')),
    block_reason        TEXT,
    custodian_signature TEXT NOT NULL,
    created_at          INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_vlt_epoch ON vlt_records(epoch_timestamp);
CREATE INDEX IF NOT EXISTS idx_vlt_customer_epoch ON vlt_records(customer_id, epoch_timestamp);
CREATE INDEX IF NOT EXISTS idx_vlt_anchor ON vlt_records(vault_anchor);
CREATE INDEX IF NOT EXISTS idx_vlt_system ON vlt_records(system_id, epoch_timestamp);

CREATE TABLE IF NOT EXISTS interceptor_events (
    event_id            TEXT PRIMARY KEY,
    record_id           TEXT NOT NULL REFERENCES vlt_records(record_id),
    epoch_timestamp     INTEGER NOT NULL,
    customer_id         TEXT NOT NULL,
    system_id           TEXT NOT NULL,
    policy_triggered    TEXT NOT NULL,
    enforcement_action  TEXT NOT NULL CHECK(enforcement_action IN ('block','warn','log_only')),
    latency_ms          INTEGER,
    false_positive_flag INTEGER DEFAULT 1,
    created_at          INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_interceptor_epoch ON interceptor_events(epoch_timestamp);
CREATE INDEX IF NOT EXISTS idx_interceptor_customer ON interceptor_events(customer_id, epoch_timestamp);

CREATE TABLE IF NOT EXISTS disclosure_log (
    disclosure_id       TEXT PRIMARY KEY,
    requestor_id        TEXT NOT NULL,
    authority_reference TEXT NOT NULL,
    authority_type      TEXT NOT NULL CHECK(authority_type IN ('regulatory_subpoena','court_order','internal_audit','customer_request','vanguard_review')),
    artifact_manifest_hash TEXT NOT NULL,
    record_count        INTEGER NOT NULL,
    first_record_epoch  INTEGER NOT NULL,
    last_record_epoch   INTEGER NOT NULL,
    jurisdiction_scope  TEXT NOT NULL,
    custodian_signature TEXT NOT NULL,
    disclosed_at        INTEGER NOT NULL,
    expiry_epoch        INTEGER,
    created_at          INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_disclosure_authority ON disclosure_log(authority_reference);
CREATE INDEX IF NOT EXISTS idx_disclosure_customer ON disclosure_log(requestor_id, disclosed_at);

CREATE TABLE IF NOT EXISTS artifact_manifests (
    manifest_id         TEXT PRIMARY KEY,
    disclosure_id       TEXT NOT NULL REFERENCES disclosure_log(disclosure_id),
    artifact_type       TEXT NOT NULL CHECK(artifact_type IN ('regulatory_package','litigation_hold','forensic_export','audit_trail')),
    r2_package_key      TEXT NOT NULL,
    package_hash        TEXT NOT NULL,
    record_ids_hash     TEXT NOT NULL,
    generated_at        INTEGER NOT NULL,
    expires_at          INTEGER
);

CREATE TABLE IF NOT EXISTS policy_matrices (
    policy_id           TEXT PRIMARY KEY,
    policy_code         TEXT NOT NULL UNIQUE,
    policy_name         TEXT NOT NULL,
    policy_json_ref     TEXT NOT NULL,
    effective_from      INTEGER NOT NULL,
    effective_until     INTEGER,
    jurisdiction_scope  TEXT NOT NULL,
    is_active           INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS epoch_markers (
    epoch_id            TEXT PRIMARY KEY,
    wave_number         INTEGER NOT NULL CHECK(wave_number BETWEEN 1 AND 5),
    wave_label          TEXT NOT NULL,
    regulation_name     TEXT NOT NULL,
    enforcement_date    INTEGER NOT NULL,
    is_active           INTEGER NOT NULL DEFAULT 1,
    created_at          INTEGER NOT NULL
);
