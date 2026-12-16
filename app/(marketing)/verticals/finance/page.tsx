import type { Metadata } from "next"
import { VerticalBriefPage, type VerticalBriefData } from "@/components/brief"

const brief: VerticalBriefData = {
  metaTitle: "Financial Services AI Compliance — EXFCT Verticals",
  metaDescription:
    "SEC, FTC, GLBA, SOX, CFPB, DORA, and state AI exposure for financial institutions — with the architecture that produces the evidence.",
  hero: {
    label: "VERTICAL PAGE",
    title: "Financial Services AI Compliance",
    subtitle: "Where Capital Markets and Enforcement Converge",
    body: [
      "Financial institutions deploying AI face the densest regulatory overlap in any sector: SEC disclosure rules, FTC consumer protection, GLBA safeguards, SOX internal controls, CFPB fair lending, state insurance regulations, and emerging AI-specific statutes. Most vendors offer monitoring. EXFCT offers structural compliance — controls embedded in architecture, not layered on top of it.",
    ],
  },
  terrain: {
    heading: "The Actual Regulatory Terrain",
    sections: [
      {
        heading: "Federal",
        table: {
          caption:
            "Federal financial-services AI requirements, their statutory basis, enforcement reality, and EXFCT coverage.",
          columns: [
            "Requirement",
            "Statutory Basis",
            "Enforcement Reality",
            "What EXFCT Provides",
          ],
          rows: [
            [
              "GLBA Safeguards Rule",
              "15 USC 6801, 16 CFR 314",
              "FTC civil enforcement via consent orders (consumer redress can reach millions); criminal penalties under 15 U.S.C. § 6805(b): up to $100,000 per violation for institutions, up to $10,000 plus 5 years' imprisonment for officers and directors",
              "Clearance enforces NPI access policies at inference time; VLT provides cryptographic evidence supporting Safeguards compliance",
            ],
            [
              "SOX ICFR",
              "15 USC 7241, SEC Release 34-55928",
              "SEC enforcement; individual officers liable up to $5M and 20 years for willful false certifications",
              "VLT creates immutable AI decision logs for financial reporting audit trails; supports ICFR documentation",
            ],
            [
              "SEC AI Disclosure",
              "Predictive data analytics proposal (Release 34-96090, July 2023); withdrawn by the SEC in June 2025. No comprehensive federal AI disclosure rule.",
              "2 firms fined in 2024 (Delphia: $225K; Global Predictions: $175K) for AI washing; no comprehensive AI rule yet",
              "Clearance can enforce disclosure tagging on AI-generated investment advice; VLT documents compliance history",
            ],
            [
              "FTC Section 5",
              "15 USC 45",
              "Consumer redress (BetterHelp: $7.8M); consent orders with future conduct restrictions (Drizly: $0 penalty, but strict data security requirements)",
              "Clearance can block data-sharing patterns that trigger Section 5 exposure; VLT provides evidence of good-faith compliance",
            ],
            [
              "CFPB Fair Lending",
              "ECOA, FCRA, UDAP",
              "Pattern-or-practice discrimination in AI credit models; CFPB Circulars 2022-03 and 2023-03 on AI in adverse action notices",
              "Clearance enforces adverse-action documentation requirements; VLT stores model-decision basis for fair lending audits",
            ],
            [
              "DORA (EU)",
              "Regulation (EU) 2022/2554",
              "Applies to EU financial entities and critical ICT providers; penalties are set by member states under Article 53; national maxima range from EUR 2M to EUR 20M or 5–10% of annual turnover depending on jurisdiction",
              "VLT provides ICT incident reporting artifacts; VLT ensures EU financial data residency",
            ],
          ],
          sources: [
            {
              label: "SEC AI Washing Enforcement",
              href: "https://www.sec.gov/news/press-release/2024-25",
            },
            {
              label: "FTC BetterHelp Order",
              href: "https://www.ftc.gov/business-guidance/blog/2023/03/ftc-finalizes-order-banning-betterhelp-disclosing-consumer-health-data-advertising",
            },
            {
              label: "DORA Text",
              href: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022R2554",
            },
          ],
        },
      },
      {
        heading: "State",
        table: {
          caption:
            "State AI, privacy, and cybersecurity statutes affecting financial AI, with status, penalty structure, and EXFCT mapping.",
          variant: "matrix",
          columns: ["Jurisdiction", "Law", "Status", "Penalty Structure", "EXFCT Mapping"],
          rows: [
            [
              "Colorado",
              "SB 26-189 (ADMT Act)",
              { pill: "Effective January 1, 2027", tone: "dated" },
              {
                penalty:
                  "Up to $20,000 per violation via Colo. Rev. Stat. 6-1-112; 60-day cure period; no private right of action",
              },
              "Pre-configured ADMT disclosure/explanation policies for lending, insurance, underwriting decisions",
            ],
            [
              "Texas",
              "HB 149 (TRAIGA)",
              { pill: "Effective January 1, 2026", tone: "dated" },
              { penalty: "$10K-$200K per violation" },
              "High-risk AI threshold enforcement for credit/insurance models",
            ],
            [
              "New York",
              "NYDFS Cybersecurity Regulation (23 NYCRR 500)",
              { pill: "Active", tone: "active" },
              {
                penalty:
                  "Administrative penalties up to $1,000 per violation; potential license revocation",
              },
              "Clearance enforces access-control policies mapped to NYDFS requirements; VLT provides incident response documentation",
            ],
            [
              "California",
              "CCPA/CPRA",
              { pill: "Active", tone: "active" },
              { penalty: "$2,663 per violation; $7,988 intentional/minor" },
              "Financial data minimization enforcement; consumer request fulfillment logging",
            ],
            [
              "Illinois",
              "BIPA",
              { pill: "Active", tone: "active" },
              { penalty: "$1,000-$5,000 per violation + attorney fees" },
              "Biometric data encryption for facial recognition/fingerprint-based authentication",
            ],
          ],
        },
      },
    ],
  },
  architecture: {
    heading: "The Architectural Argument",
    intro: [
      "Financial regulators do not assess your AI for accuracy. They assess it for accountability.",
      'When the SEC investigates AI washing, they do not ask "Was the model good?" They ask: "What did you claim? What did the model actually do? Can you prove the difference?" When the CFPB examines a credit model for disparate impact, they do not ask "Is the model fair?" They ask: "What data trained it? What decisions did it make? Can you reproduce the outcome?"',
      "Most AI governance tools give you dashboards. EXFCT gives you evidence.",
    ],
    cards: [
      {
        number: "01",
        title: "Clearance: Policy Enforcement at the Point of Capital Commitment",
        blocks: [
          "In financial services, the dangerous moment is not when the model trains. It is when the model acts. When an AI system recommends a trade, approves a loan, or flags a transaction for review, that is the moment regulatory exposure crystallizes.",
          "Clearance evaluates the inference request against policy before execution:",
          [
            "Is the borrower in a protected class where adverse action requires specific documentation?",
            "Does the investment recommendation meet disclosure thresholds?",
            "Does the transaction surveillance model comply with data residency requirements?",
          ],
          "If the policy is not met, the inference is blocked. The event is logged. The compliance officer is notified in real time.",
        ],
      },
      {
        number: "02",
        title: "VLT: The Immutable Ledger for ICFR and Audit",
        blocks: [
          "SOX does not require you to log AI decisions. It requires you to maintain internal controls over financial reporting. If an AI system contributes to a financial model, that system is within the scope of ICFR.",
          "VLT creates a tamper-evident record of every AI decision affecting financial reporting. Not screenshots. Not CSV exports. Cryptographically signed JSON logs with hash chains, timestamped to NTP-traceable standards, stored for 1,095 days. When the external auditor asks for evidence of AI controls, you produce it in the format they can validate.",
        ],
      },
      {
        number: "03",
        title: "VLT: Jurisdiction-Specific Financial Data",
        blocks: [
          "GDPR Chapter V restricts transfers of EU personal data outside the EEA, and many EU financial institutions contractually commit to EU data residency. NYDFS Part 500 requires covered entities to maintain cybersecurity policies addressing data retention and to report to the board on material cybersecurity issues. CFPB expects you to know where consumer data resides.",
          "VLT deploys single-tenant environments in the jurisdiction where the data is legally required to stay. Not a checkbox. A contractual and architectural guarantee.",
        ],
      },
    ],
  },
  useCase: {
    label: "USE CASE",
    title: "Algorithmic Trading Compliance",
    columns: [
      {
        tone: "problem",
        header: "THE PROBLEM",
        blocks: [
          'A hedge fund deploys an LLM to generate trade recommendations. The LLM ingests market data, research reports, and internal strategy documents. The fund\'s marketing materials claim the system uses "AI to identify alpha opportunities." An SEC examination asks: What does "AI" mean? What did the model actually do? Can you prove the recommendations were reviewed before execution?',
        ],
      },
      {
        tone: "without",
        header: "WITHOUT EXFCT",
        blocks: [
          "The fund scrambles to produce documentation. The LLM provider has no audit trail of inference inputs. The fund's logs are in a SaaS dashboard that exports to CSV. The SEC's investigation stretches for months. Penalty exposure includes AI washing fines and reputational damage.",
        ],
      },
      {
        tone: "with",
        header: "WITH EXFCT",
        blocks: [
          [
            "Clearance tags every inference that feeds into a trade recommendation with disclosure metadata, supporting SEC marketing review requirements.",
            "VLT captures the full chain: market data inputs, model reasoning (if available), human override decisions, and execution timestamps. This documentation is cryptographically signed and tamper-evident.",
            "VLT ensures strategy data and model outputs reside in the jurisdiction required by prime broker agreements and regulatory commitments.",
            "When the SEC asks for evidence, the fund produces a forensically sound package in hours, not months.",
          ],
        ],
      },
    ],
  },
  exposure: {
    heading: "Verified Penalty Exposure Model",
    intro: [
      "For a mid-sized asset manager ($5B AUM) using AI in portfolio construction and client communications:",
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
          "SEC AI washing (marketing claims)",
          "2 firms: Delphia ($225K), Global Predictions ($175K)",
          "Clearance enforces disclosure tagging; VLT documents marketing-claim vs. model-capability gaps",
        ],
        [
          "SOX ICFR (AI in financial reporting)",
          "SOX requires adequate ICFR, not inference-time logging. But AI within ICFR scope must be auditable.",
          "VLT provides immutable AI decision logs for ICFR audit trails",
        ],
        [
          "GLBA Safeguards (NPI protection)",
          "Up to $100K per violation for financial institutions; individual officers up to $10K + 5 years criminal",
          "Clearance enforces NPI access controls at inference time",
        ],
        [
          "FTC Section 5 (deceptive data practices)",
          "BetterHelp: $7.8M consumer redress; Drizly: $0 monetary penalty (consent order only)",
          "Clearance can block data-sharing violations; VLT provides compliance evidence",
        ],
        [
          "DORA (EU financial entities)",
          "Member-state regimes range from EUR 2M to EUR 20M or 5–10% of annual turnover (Article 53).",
          "VLT provides ICT incident logs; VLT ensures EU data residency",
        ],
      ],
    },
  },
  mapping: {
    heading: "What You Get",
    table: {
      caption:
        "EXFCT components, their financial-services capability, and the output they produce.",
      variant: "mapping",
      stackOnMobile: true,
      columns: ["Component", "Capability", "Output"],
      columnClasses: ["component", null, "output"],
      rows: [
        [
          "Clearance",
          "Real-time financial data access control",
          "Blocked unauthorized inferences; reduced SEC/FTC/CFPB exposure",
        ],
        [
          "VLT",
          "Jurisdiction-specific financial data storage",
          "GDPR, NYDFS, and data residency compliance support",
        ],
        [
          "VLT",
          "1,095-day immutable audit trail",
          "Cryptographic evidence for SEC examinations, SOX audits, FTC investigations",
        ],
        [
          "Regulation Registry",
          "Statutory intelligence with citations to primary sources",
          "Quarterly dossier updates; pre-enforcement readiness",
        ],
      ],
    },
  },
  cta: {
    heading: "Next Step",
    body: [
      "Request the Financial Services AI Compliance Diagnostic. We map your AI deployment against the verified federal and state matrix — SEC, FTC, GLBA, SOX, CFPB, DORA, state AI laws — and deliver a gap analysis with remediation priorities in 72 hours.",
    ],
    action: { label: "Request Diagnostic", href: "/contact" },
  },
  classification:
    "Document Classification: EXFCT Vertical Intelligence | Primary-Source Cited | Last Updated: December 11, 2026",
}

export const metadata: Metadata = {
  title: brief.metaTitle,
  description: brief.metaDescription,
}

export default function FinanceVerticalPage(): JSX.Element {
  return <VerticalBriefPage brief={brief} />
}
