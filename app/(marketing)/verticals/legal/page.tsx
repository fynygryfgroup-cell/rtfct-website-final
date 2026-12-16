import type { Metadata } from "next"
import { VerticalBriefPage, type VerticalBriefData } from "@/components/brief"

const brief: VerticalBriefData = {
  metaTitle: "Legal & Law Firm AI Compliance — EXFCT Verticals",
  metaDescription:
    "ABA Model Rules 1.1, 1.6, and 5.3, state bar AI ethics opinions, privilege preservation, and cryptographically signed attestation for law firms deploying AI.",
  hero: {
    label: "VERTICAL PAGE",
    title: "Legal & Law Firm AI Compliance",
    subtitle: "When Attorney-Client Privilege Meets Algorithmic Output",
    body: [
      "Law firms deploying AI face a unique regulatory stack: attorney ethics rules that predate computing, confidentiality obligations that are absolute, state bar AI guidance that is still forming, and client mandates that increasingly require proof of AI governance. The risk is not just financial. It is existential to the practice.",
    ],
  },
  terrain: {
    heading: "The Actual Regulatory Terrain",
    sections: [
      {
        heading: "Professional Responsibility",
        table: {
          caption:
            "Professional responsibility requirements for AI-assisted legal work, their authority, enforcement reality, and EXFCT coverage.",
          columns: [
            "Requirement",
            "Authority",
            "Enforcement Reality",
            "What EXFCT Provides",
          ],
          rows: [
            [
              "Competence (AI-assisted work)",
              "ABA Model Rule 1.1",
              "State bars issuing AI ethics opinions (e.g., CA State Bar 2024, NY State Bar 2025); malpractice exposure for AI-hallucinated briefs",
              "Clearance flags AI outputs requiring human verification before client delivery; Forge documents the human-AI review chain",
            ],
            [
              "Confidentiality",
              "ABA Model Rule 1.6",
              "Client confidentiality extends to AI inputs; transmitting client data to third-party LLMs without consent may violate Rule 1.6",
              "Sovereign Vault isolates client matter data in single-tenant environments with no shared infrastructure; Clearance blocks unauthorized data egress",
            ],
            [
              "Supervision",
              "ABA Model Rule 5.1, 5.3",
              "Partners responsible for AI output of subordinates; failure to supervise AI-assisted work is emerging malpractice theory",
              "Forge creates immutable supervision logs: who reviewed what AI output, when, and what changes were made",
            ],
            [
              "Candor to Tribunal",
              "ABA Model Rule 3.3",
              "Multiple 2023-2024 sanctions for AI-hallucinated citations (Mata v. Avianca, Park v. Kim)",
              "Clearance validates AI-generated citations against verified legal databases before inclusion in filings",
            ],
          ],
          sourceLabel: "Sources:",
          sources: [
            {
              label: "ABA Formal Opinion 512 (2024)",
              href: "https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/model_rules_of_professional_conduct_table_of_contents/",
            },
            {
              label: "Mata v. Avianca, No. 22-cv-1461 (S.D.N.Y. 2023)",
              href: "https://storage.courtlistener.com/recap/gov.uscourts.nysd.564431/gov.uscourts.nysd.564431.26.0.pdf",
            },
          ],
        },
      },
      {
        heading: "Data Protection & Security",
        table: {
          caption:
            "Data-protection statutes affecting law firm AI, with status, penalty structure, and EXFCT mapping.",
          variant: "matrix",
          columns: ["Jurisdiction", "Law", "Status", "Penalty Structure", "EXFCT Mapping"],
          rows: [
            [
              "New York",
              "SHIELD Act + 23 NYCRR 500",
              { pill: "Active", tone: "active" },
              {
                penalty:
                  "Administrative penalties up to $1,000 per violation; AG civil penalties up to $5,000 per violation; potential license implications",
              },
              "Clearance enforces NYDFS access controls; Forge provides breach notification documentation",
            ],
            [
              "California",
              "CCPA/CPRA",
              { pill: "Active", tone: "active" },
              { penalty: "$2,663 per violation; $7,988 intentional/minor" },
              "Client data minimization; consumer request fulfillment logging",
            ],
            [
              "Illinois",
              "BIPA",
              { pill: "Active", tone: "active" },
              { penalty: "$1,000-$5,000 per violation + attorney fees" },
              "Biometric data encryption for document/facial authentication",
            ],
            [
              "Texas",
              "HB 149 (TRAIGA)",
              { pill: "Effective January 1, 2026", tone: "dated" },
              { penalty: "$10K-$200K per violation" },
              "High-risk AI threshold for automated legal decision tools",
            ],
            [
              "Colorado",
              "SB 26-189 (ADMT Act)",
              { pill: "Effective January 1, 2027", tone: "dated" },
              {
                penalty:
                  "Up to $20,000 per violation under the Colorado Consumer Protection Act; 60-day cure period; no private right of action",
              },
              "ADMT disclosure and human-review policy enforcement for legal services decisions",
            ],
            [
              "EU",
              "GDPR",
              { pill: "Active", tone: "active" },
              { penalty: "Up to EUR 20M or 4% global turnover" },
              "Sovereign Vault EU data residency; Clearance enforces Article 32 security controls",
            ],
            [
              "UK",
              "UK GDPR",
              { pill: "Active", tone: "active" },
              { penalty: "Up to GBP 17.5M or 4% global turnover" },
              "UK data residency; ICO-ready audit trails",
            ],
          ],
        },
      },
    ],
  },
  architecture: {
    heading: "The Architectural Argument",
    intro: [
      "Legal practice is built on trust. Trust is built on evidence. When a law firm uses AI to draft contracts, research precedent, or analyze discovery, the client, the court, and the malpractice carrier all ask the same question: how do you know the AI did not compromise the work product?",
      "Most AI governance tools answer this with policies. EXFCT answers it with architecture.",
    ],
    cards: [
      {
        number: "01",
        title: "Clearance: Privilege Protection at the Inference Layer",
        blocks: [
          "The most dangerous moment for a law firm is not when the partner reviews AI output. It is when the associate sends a client document to a public LLM for summarization. That single act may waive attorney-client privilege, violate Rule 1.6, and expose the firm to malpractice liability.",
          "Clearance evaluates every inference request before it leaves the firm's environment:",
          [
            "Does the request contain client-confidential information?",
            "Is the destination model approved under the firm's AI governance policy?",
            "Does the jurisdiction require data residency that the provider cannot meet?",
          ],
          "If the answer to any question is no, the request is blocked. The associate is notified. The compliance officer is alerted. The privilege is preserved.",
        ],
      },
      {
        number: "02",
        title: "Forge: The Immutable Record for Malpractice Defense",
        blocks: [
          "When a malpractice claim alleges that AI output caused client harm, the firm must produce evidence of the human-AI review chain. Forge creates a cryptographically signed record of every AI-assisted task:",
          [
            "The prompt sent to the AI",
            "The model used and its version",
            "The attorney who reviewed the output",
            "The changes made, the time spent reviewing, and the final work product",
          ],
          "This is not an activity log. It is a forensic artifact. Admissible under FRE 902(13) and (14) if properly maintained.",
        ],
      },
      {
        number: "03",
        title: "Sovereign Vault: Matter-by-Matter Data Isolation",
        blocks: [
          "Law firm data cannot commingle. A single shared database across clients creates conflicts, confidentiality risks, and malpractice exposure. Sovereign Vault deploys single-tenant environments per matter or per client, ensuring that no client data shares infrastructure with another. This is not a feature. It is a structural requirement for firms handling competing clients or regulated industries.",
        ],
      },
    ],
  },
  useCase: {
    label: "USE CASE",
    title: "AI-Assisted Contract Review",
    columns: [
      {
        tone: "problem",
        header: "THE PROBLEM",
        blocks: [
          "A firm uses an AI tool to review vendor agreements for a healthcare client. The AI flags indemnification gaps. An associate incorporates the AI's recommendations into a client memorandum without independent verification. The recommendations contain an AI hallucination about HIPAA business associate agreement requirements. The client relies on the memo, enters the contract, and later faces an OCR investigation. The client sues the firm for malpractice.",
        ],
      },
      {
        tone: "without",
        header: "WITHOUT EXFCT",
        blocks: [
          "The firm has no record of which AI tool generated the recommendation, what prompt produced it, or whether any attorney verified it. The malpractice carrier settles. The firm's reputation is damaged.",
        ],
      },
      {
        tone: "with",
        header: "WITH EXFCT",
        blocks: [
          [
            "Clearance routes contract-review AI requests only to approved models with verified legal training data.",
            "Forge captures the full review chain: AI output, associate review timestamp, partner approval signature, and final client memo. Every step is cryptographically signed.",
            "Sovereign Vault isolates the healthcare client's data in a single-tenant environment, ensuring no commingling with other client matters.",
            "When the malpractice claim is filed, the firm produces the forensic package in hours, demonstrating reasonable care in AI supervision.",
          ],
        ],
      },
    ],
  },
  exposure: {
    heading: "Verified Penalty Exposure Model",
    intro: [
      "For a 200-attorney firm with AI tools in litigation support, contract review, and e-discovery:",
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
          "Malpractice (AI-hallucinated work product)",
          "Actual cases: Mata ($5K sanctions), Park (disciplinary referral), multiple 2024 sanctions",
          "Forge documents human-AI review chain; Clearance flags outputs requiring verification",
        ],
        [
          "Ethics violation (client data to unauthorized LLM)",
          "State bar discipline; potential malpractice; privilege waiver",
          "Clearance blocks unauthorized AI data egress; Sovereign Vault isolates client data",
        ],
        [
          "GDPR (EU client data)",
          "Actual: up to EUR 20M or 4% global turnover (EU GDPR); up to £17.5M or 4% global annual turnover (UK GDPR, enforced by the ICO)",
          "Sovereign Vault EU residency; Forge provides Article 32 evidence",
        ],
        [
          "CCPA/CPRA (California clients)",
          "Actual: $2,663 per violation; $7,988 intentional/minor",
          "Client data minimization enforcement; consumer request logging",
        ],
        [
          "BIPA (biometric data in e-discovery)",
          "$1,000-$5,000 per violation + attorney fees",
          "Sovereign Vault encrypts biometric data; Forge provides consent audit trails",
        ],
      ],
    },
  },
  mapping: {
    heading: "What You Get",
    table: {
      caption: "EXFCT components, their law firm capability, and the output they produce.",
      variant: "mapping",
      stackOnMobile: true,
      columns: ["Component", "Capability", "Output"],
      columnClasses: ["component", null, "output"],
      rows: [
        [
          "Clearance",
          "Privilege-preserving AI access control",
          "Blocked unauthorized data egress; preserved attorney-client privilege",
        ],
        [
          "Sovereign Vault",
          "Matter-by-matter data isolation",
          "No commingling; conflicts-proof infrastructure",
        ],
        [
          "Forge",
          "Immutable AI review chain",
          "Cryptographic malpractice defense; ethics compliance evidence",
        ],
        [
          "CIVITAS",
          "Verified legal intelligence",
          "State bar AI ethics tracking; pre-enforcement readiness",
        ],
      ],
    },
  },
  cta: {
    heading: "Next Step",
    body: [
      "In 72 hours, our Sovereign Vault probe generates cryptographically signed proof of your firm's AI exposure — SHA3-256 sealed under FRE 902(13). Civitas Group LLC attorneys translate the technical findings into an Executive Risk Memorandum mapping your posture against ABA Model Rules 1.1, 1.6, and 5.3, the AI ethics opinions of your admission jurisdictions, and the FRCP 37(e) defensibility standard. Full delivery: 5-7 business days.",
      "We map your AI deployment against ABA Model Rules 1.1 (technology competence), 1.6 (confidentiality), and 5.3 (supervision), as interpreted by AI ethics opinions from your firm's admission jurisdictions (e.g., California Bar Op. 11-2024, Florida Op. 24-1, New York State Bar Op. 1240), and deliver cryptographically signed attestation under FRE 902(13) and 902(14).",
    ],
    action: { label: "Request Diagnostic", href: "/contact" },
    disclaimer: [
      "Civitas Group LLC is a technology compliance advisory, not a law firm. The Executive Risk Memorandum is an advisory opinion based on technical telemetry, not legal advice. Client must independently verify all findings with its own counsel. No attorney-client relationship is created. Civitas liability is limited to fees paid or insurance limits, whichever is lower.",
    ],
  },
  classification:
    "Document Classification: EXFCT Vertical Intelligence | Primary-Source Verified | Last Updated: August 25, 2026",
}

export const metadata: Metadata = {
  title: brief.metaTitle,
  description: brief.metaDescription,
}

export default function LegalVerticalPage(): JSX.Element {
  return <VerticalBriefPage brief={brief} />
}
