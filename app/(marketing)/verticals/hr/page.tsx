import type { Metadata } from "next"
import {
  EnforcementDossierPage,
  type EnforcementDossier,
} from "@/components/marketing"

export const metadata: Metadata = {
  title: "HR Enforcement — EXFCT Verticals",
  description:
    "Employment AI compliance for hiring, evaluation, and workforce management.",
}

const dossier: EnforcementDossier = {
  eyebrow: "VERTICAL ENFORCEMENT · HR",
  title: "HR ENFORCEMENT. STRUCTURALLY ENFORCED.",
  subtitle:
    "Employment AI compliance for hiring, evaluation, and workforce management.",
  context:
    "HR AI is the most dangerous deployment in enterprise technology. A hiring algorithm that discriminates. A performance evaluation tool that violates due process. A workforce management AI that makes adverse employment decisions without human review. Each is not an HR policy violation. It is a civil rights complaint, a wrongful termination lawsuit, and a front-page story.",
  dates: [
    "NOW: Illinois AI Video Interview Act requires consent for AI interview analysis",
    "NOW: NYC Local Law 144 requires bias audits for automated employment decision tools",
    "AUGUST 2, 2026: EU AI Act Article 50 applies to HR AI chatbots and candidate-facing tools",
    "Projected: EEOC AI discrimination enforcement is expected to carry evidentiary requirements (projection, not announced policy).",
    "JAN 1, 2027: Colorado SB 26-189 ADMT requirements apply to employment AI decisions",
    "JAN 1, 2027: California CCPA ADM consumer rights apply to job applicants",
  ],
  scope:
    "Applies to all employers, HR technology vendors, staffing agencies, and workforce management platforms using AI for recruiting, interviewing, performance evaluation, compensation, scheduling, or termination.",
  coverageHeading: "EXFCT HR COVERAGE",
  coverageIntro:
    "How the EXFCT HR Vertical meets the requirements structurally.",
  coverageItems: [
    {
      title: "ILLINOIS AI VIDEO INTERVIEW ACT (820 ILCS 42)",
      requirement:
        "Employers must obtain informed consent before using AI to analyze video interviews. Candidates must be notified of the AI evaluation.",
      solution:
        "Automated consent verification and notification logging. Every video interview AI analysis is logged with the candidate's consent record, the AI model used, and the evaluation output. Consent withdrawal is honored automatically and logged.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "NYC LOCAL LAW 144 (AUTOMATED EMPLOYMENT DECISION TOOLS)",
      requirement:
        "Employers using AEDTs must conduct annual bias audits, publish results, and provide candidate notification.",
      solution:
        "Bias audit trail generation. The system logs every AEDT decision with demographic metadata, decision criteria, and outcome. Annual audit packages are generated automatically in NYC Local Law 144 compliant format.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "COLORADO SB 26-189 (EMPLOYMENT ADMT)",
      requirement:
        "Employers must provide pre-use notices, adverse-outcome explanations, and human review rights for AI-driven employment decisions.",
      solution:
        "Pre-use notice generation for all candidate-facing AI. Adverse-outcome explanations are generated from the inference log. Human review rights are enforced through mandatory approval gates before adverse employment actions are finalized.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "EEOC AI DISCRIMINATION GUIDANCE",
      requirement:
        "AI systems must not discriminate based on protected characteristics. Employers must maintain records proving non-discrimination.",
      solution:
        "Disparate impact detection at inference time. The system monitors AI hiring and evaluation decisions for demographic bias patterns. If bias thresholds are detected, the decision is flagged and logged. The evidentiary record proves good-faith compliance.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "CALIFORNIA CCPA ADM (JOB APPLICANTS)",
      requirement:
        "Automated decision-making systems must provide opt-outs, pre-use notices, and access to decision logic for California residents.",
      solution:
        "California applicant rights are enforced automatically. Pre-use notices are generated. Opt-out requests are honored and logged. Decision logic is preserved in the VLT and accessible to the applicant upon request.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
    {
      title: "EU AI ACT ARTICLES 12 AND 14 (HIGH-RISK EMPLOYMENT SYSTEMS)",
      requirement:
        "High-risk employment AI systems must maintain automatic logs (Article 12) and allow effective human oversight, including intervention and override (Article 14). Article 50 separately requires disclosure when candidates interact with AI.",
      solution:
        "The VLT captures every HR AI inference with full technical documentation, human oversight attestation, and transparency metadata. The VLT captures every HR AI inference with full technical documentation, human oversight attestation, and transparency metadata. The evidentiary chain supports Article 12 logging and Article 14 oversight for high-risk employment systems, and Article 50 disclosure for candidate-facing tools.",
      coverage: "FULL STRUCTURAL COVERAGE",
    },
  ],
  features: [
    {
      title: "Candidate Consent Management",
      description:
        "Automated consent capture, verification, and withdrawal for all AI-evaluated candidates.",
    },
    {
      title: "Bias Audit Trail",
      description:
        "Demographic metadata and decision criteria are logged for every hiring and promotion decision. Annual audit packages are generated automatically.",
    },
    {
      title: "Adverse Action Documentation",
      description:
        "Every adverse employment decision is logged with the full inference chain, human review record, and legal justification.",
    },
    {
      title: "Workforce Privacy Protection",
      description:
        "Employee AI monitoring and evaluation data is isolated with HIPAA-grade vaulting when medical or personal data is involved.",
    },
    {
      title: "Cross-Border Employment",
      description:
        "Automatic handling of EU and US dual-jurisdiction requirements for global employers.",
    },
  ],
  pricing: {
    label: "HR VERTICAL",
    note: "12-month minimum commitment. Bias audit tooling included.",
  },
  included: [
    "Illinois AI Video Interview Act compliance",
    "NYC Local Law 144 bias audit trail generation",
    "Colorado SB 26-189 employment ADMT coverage",
    "EEOC discrimination detection and logging",
    "California CCPA ADM applicant rights enforcement",
    "EU AI Act Article 12 high-risk system logging + Article 50 transparency obligations",
    "Candidate consent management and withdrawal",
    "Bias audit trail and annual report generation",
    "Adverse action documentation and human review gates",
    "Workforce privacy protection",
    "Cross-border EU and US coverage",
    "Priority HR regulatory update notifications",
    "1,095-day immutable VLT retention",
  ],
  compliance: {
    heading: "HR COMPLIANCE",
    body:
      "HR AI is not a productivity tool. It is a civil rights exposure. The EXFCT HR Vertical provides structural compliance for hiring, evaluation, and workforce management AI. Every candidate is protected. Every decision is defensible. Every audit is ready.",
  },
  vanguard: {
    heading: "THE HR VANGUARD COHORT",
    body:
      "Be among the first 20 employers to deploy structural HR compliance. Vanguard members receive a discount against the record tier, priority regulatory updates, and direct implementation support.",
    ctaLabel: "JOIN THE HR VANGUARD",
  },
  customPolicy: {
    body:
      "Have your own proprietary hiring standards or institutional diversity policies? The Dedicated Substrate tier supports BYOP policy intake. We map your framework into the EXFCT enforcement layer.",
  },
}

export default function HrVerticalPage(): JSX.Element {
  return <EnforcementDossierPage dossier={dossier} />
}
