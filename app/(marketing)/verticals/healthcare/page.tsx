import type { Metadata } from "next"
import { VerticalBriefPage, type VerticalBriefData } from "@/components/brief"

const brief: VerticalBriefData = {
  metaTitle: "Healthcare AI Compliance — EXFCT Verticals",
  metaDescription:
    "HIPAA, FDA, and state AI exposure for clinical, administrative, and patient-facing AI — with the architecture that produces the evidence.",
  hero: {
    label: "VERTICAL PAGE",
    title: "Healthcare AI Compliance",
    subtitle: "When Patient Outcomes and Legal Exposure Converge",
    body: [
      "Healthcare organizations deploying AI face a collision of regulatory gravity: HIPAA's six-year retention requirement for compliance documentation (medical record retention varies by state), FDA's software-as-medical-device pathway, state biometric laws, and emerging AI-specific statutes. Most compliance programs address the first layer. EXFCT addresses the architectural layer beneath it.",
    ],
  },
  terrain: {
    heading: "The Actual Regulatory Terrain",
    sections: [
      {
        heading: "Federal",
        table: {
          caption:
            "Federal healthcare AI requirements, their statutory basis, enforcement reality, and EXFCT coverage.",
          columns: [
            "Requirement",
            "Statutory Basis",
            "Enforcement Reality",
            "What EXFCT Provides",
          ],
          rows: [
            [
              "PHI access controls",
              "45 CFR 164.312(a)",
              "HHS OCR investigations average 18-24 months; civil penalties up to $2.19M annually per identical provision (Tier 4, 2026 inflation-adjusted)",
              "Clearance enforces role-based PHI access at inference time; Sovereign Vault isolates PHI in single-tenant, region-specific environments",
            ],
            [
              "Audit trail retention",
              "45 CFR 164.316(b)(2)(i)",
              "Six-year minimum for compliance documentation (45 CFR 164.316(b)(2)(i)); OCR expects contemporaneous logs during investigation. Medical record retention varies by state (typically 6–10 years).",
              "Forge delivers 1,095-day immutable logs with SHA3-256 cryptographic signing; exportable to OCR in under 4 hours",
            ],
            [
              "Breach notification",
              "45 CFR 164.400-414",
              "60-day clock; failure to notify carries same tiered penalties as underlying violation",
              "Forge generates breach documentation packages automatically, including forensic timeline and affected-record count",
            ],
            [
              "Algorithmic bias (clinical decision support)",
              "21st Century Cures Act (not HIPAA)",
              "FDA enforcement through software premarket notification for CDS classified as SaMD",
              "Clearance captures decision-basis metadata required for FDA 510(k) submissions involving AI",
            ],
          ],
          sources: [
            {
              label: "HHS OCR Enforcement Data",
              href: "https://ocrportal.hhs.gov/ocr/breach/breach_report.jsf",
            },
            {
              label: "FDA Software as Medical Device Guidance",
              href: "https://www.fda.gov/medical-devices/digital-health/software-medical-device-samd",
            },
          ],
        },
      },
      {
        heading: "State",
        table: {
          caption:
            "State AI and privacy statutes affecting healthcare AI, with status, penalty structure, and EXFCT mapping.",
          variant: "matrix",
          columns: ["Jurisdiction", "Law", "Status", "Penalty Structure", "EXFCT Mapping"],
          rows: [
            [
              "Colorado",
              "SB 26-189 (ADMT Act)",
              { pill: "Effective January 1, 2027", tone: "dated" },
              {
                penalty:
                  "Up to $20,000 per violation under Colo. Rev. Stat. 6-1-112; 60-day cure period; no private right of action",
              },
              "Pre-configured ADMT disclosure and human-review policy packs; documentation for AG review",
            ],
            [
              "Texas",
              "HB 149 (TRAIGA)",
              { pill: "Effective January 1, 2026", tone: "dated" },
              {
                penalty:
                  "$10,000-$200,000 per violation; up to $40,000/day for continuing violations",
              },
              "High-risk AI threshold enforcement; documentation package for AG review",
            ],
            [
              "Illinois",
              "BIPA (740 ILCS 14)",
              { pill: "Active", tone: "active" },
              { penalty: "$1,000 (negligent) / $5,000 (intentional) per violation" },
              "Biometric template encryption; consent-and-notice audit trails via Forge",
            ],
            [
              "New York City",
              "Local Law 144",
              { pill: "Active", tone: "active" },
              {
                penalty:
                  "Up to $500 per first violation; $1,500 per subsequent violation",
              },
              "AEDT bias audit artifact storage; candidate disclosure enforcement",
            ],
            [
              "California",
              "CCPA/CPRA + SB 942",
              { pill: "Active", tone: "active" },
              {
                penalty:
                  "$2,663 per violation; $7,988 for intentional or minor-related violations",
              },
              "AI-generated content disclosure logging; PHI data minimization enforcement",
            ],
          ],
        },
      },
    ],
  },
  architecture: {
    heading: "The Architectural Argument",
    intro: [
      "HIPAA compliance is not achieved by checking boxes. It is achieved by embedding control into infrastructure.",
      "Most AI governance tools sit off to the side: they observe, they alert, they generate reports. They do not stop unauthorized PHI access at the moment of inference. They do not cryptographically bind audit logs to prevent tampering. They do not enforce data residency by architectural design rather than policy configuration.",
      "EXFCT's stack is built on three architectural principles that map directly to HIPAA's Security Rule:",
    ],
    cards: [
      {
        number: "01",
        title: "Clearance: Active Enforcement, Not Passive Monitoring",
        blocks: [
          "Clearance sits at the API layer between your AI system and your data. It evaluates every inference request against policy — not after the fact, but before the data leaves the vault. If a role-based access control rule, a data residency constraint, or a minimum necessary standard would be violated, the request is blocked. The event is logged in Forge. The SOC receives the alert through your existing SIEM.",
          "This is the difference between detecting a breach and preventing one. OCR's breach portal shows over 5,000 reported incidents since 2009. Most began with access controls that were configured but not enforced at the point of execution.",
          "In 2017, Memorial Healthcare System paid $5.5 million to OCR after investigators found it had failed to implement procedures to regularly review audit logs — allowing employees to impermissibly access the records of about 115,000 patients without detection. OCR stated directly: ‘A lack of access controls and regular review of audit logs helps hackers or malevolent insiders to cover their electronic tracks.’ Memorial had access policies. It had audit logging technology. What it lacked was the operational enforcement to make those controls real. EXFCT's Clearance enforces compliance at the point of action — every AI action is checked against policy and sealed, and every action that fails is held for human review.",
        ],
      },
      {
        number: "02",
        title: "Sovereign Vault: Data Residency by Design",
        blocks: [
          'HIPAA does not mandate cloud location, but OCR\'s investigation guidance consistently asks: "Where is the data? Who has access? How do you know?"',
          "Sovereign Vault answers all three. Single-tenant. Region-specific. No commingled infrastructure. Your PHI never transits through shared compute. This is not a configuration setting. It is an architectural guarantee.",
        ],
      },
      {
        number: "03",
        title: "Forge: Immutable Evidence, Not Editable Reports",
        blocks: [
          "HIPAA requires you to produce evidence of compliance. OCR does not accept screenshots. Forge generates cryptographically signed logs with hash chains that survive adversarial scrutiny. When an OCR investigator asks for six years of access logs, you produce them in hours, not weeks. When opposing counsel questions the integrity of your AI decision records, the cryptographic proof answers before you do.",
        ],
      },
    ],
  },
  useCase: {
    label: "USE CASE",
    title: "Clinical Decision Support AI",
    columns: [
      {
        tone: "problem",
        header: "THE PROBLEM",
        blocks: [
          "A health system deploys an LLM-powered clinical documentation tool. A physician prompts the system with patient symptoms. The LLM suggests a diagnosis. Under HIPAA, that prompt contains PHI. Under FDA guidance, if the tool is classified as clinical decision support software, it may require 510(k) clearance. Under state law, if the LLM retains the prompt for training, that may violate data minimization requirements.",
        ],
      },
      {
        tone: "without",
        header: "WITHOUT EXFCT",
        blocks: [
          "The health system discovers the compliance gap during an OCR investigation or FDA inspection. Remediation costs include legal fees, penalty exposure, potential 510(k) submission delays, and reputational damage.",
        ],
      },
      {
        tone: "with",
        header: "WITH EXFCT",
        blocks: [
          [
            "Clearance evaluates every prompt against PHI access policies before transmission to the LLM.",
            "Sovereign Vault ensures the LLM provider has no access to underlying PHI — only processed, de-identified outputs.",
            "Forge captures the full decision chain: prompt, policy evaluation, model response, human review, and outcome. This documentation supports both HIPAA audit response and FDA submission requirements.",
          ],
        ],
      },
    ],
  },
  exposure: {
    heading: "Verified Penalty Exposure Model",
    intro: [
      "For a mid-sized health system processing 500,000 patient encounters annually:",
    ],
    table: {
      caption:
        "The verified statutory reality and EXFCT's mitigation.",
      variant: "exposure",
      stackOnMobile: true,
      columns: [
        "Risk Scenario",
        "Verified Reality",
        "EXFCT Mitigation",
      ],
      columnClasses: [null, "verified", "mitigation"],
      rows: [
        [
          "HIPAA Tier 4 violation (willful neglect, uncorrected)",
          "Historical error: '$1.5M' conflated the annual civil cap with a per-incident figure. Civil maximum: $2.19M annually per identical provision. Criminal maximum: $250,000 per violation (42 U.S.C. § 1320d-6(b)(3)).",
          "Clearance prevents willful-neglect findings by enforcing controls at inference time.",
        ],
        [
          "Colorado SB 26-189 (ADMT, consequential decision)",
          "SB 24-205 was repealed May 2026. SB 26-189 (ADMT) takes effect January 1, 2027. AG enforcement under the Colorado Consumer Protection Act (up to $20K per violation); 60-day cure period; no private right of action. 3-year record retention required.",
          "Pre-configured ADMT policy packs; disclosure and human-review automation before enforcement date.",
        ],
        [
          "Illinois BIPA (biometric data from imaging AI)",
          "$1,000-$5,000 per violation + attorney fees",
          "Sovereign Vault encrypts biometric templates; Forge provides consent audit trail.",
        ],
        [
          "Texas TRAIGA (high-risk clinical AI)",
          "$10K-$200K per violation",
          "Configurable high-risk threshold enforcement; TRAIGA-ready documentation.",
        ],
      ],
    },
  },
  mapping: {
    heading: "What You Get",
    table: {
      caption: "EXFCT components, their healthcare capability, and the output they produce.",
      variant: "mapping",
      stackOnMobile: true,
      columns: ["Component", "Capability", "Output"],
      columnClasses: ["component", null, "output"],
      rows: [
        [
          "Clearance",
          "Real-time PHI access control",
          "Blocked unauthorized inferences; reduced OCR exposure",
        ],
        [
          "Sovereign Vault",
          "Single-tenant, region-specific PHI storage",
          "Data residency compliance; no shared infrastructure",
        ],
        [
          "Forge",
          "1,095-day immutable audit trail",
          "Cryptographic evidence for OCR, FDA, state AG investigations",
        ],
        [
          "CIVITAS",
          "Verified legal intelligence",
          "Quarterly dossier updates; pre-enforcement readiness",
        ],
      ],
    },
  },
  cta: {
    heading: "Next Step",
    body: [
      "Request the Healthcare AI Compliance Diagnostic. We map your current AI deployment against the verified regulatory matrix — HIPAA, FDA, state AI laws — and deliver a gap analysis with remediation priorities in 72 hours.",
    ],
    action: { label: "Request Diagnostic", href: "/contact" },
  },
  classification:
    "Document Classification: EXFCT Vertical Intelligence | Primary-Source Verified | Last Updated: August 25, 2026",
}

export const metadata: Metadata = {
  title: brief.metaTitle,
  description: brief.metaDescription,
}

export default function HealthcareVerticalPage(): JSX.Element {
  return <VerticalBriefPage brief={brief} />
}
