from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

PATCHES = [
    # 1. Finance vertical remaining lines
    ("app/(marketing)/verticals/finance/page.tsx",
     "Document Classification: EXFCT Vertical Intelligence | Primary-Source Verified | Last Updated: August 25, 2026",
     "Document Classification: EXFCT Vertical Intelligence | Primary-Source Cited | Last Updated: December 11, 2026"),
    ("app/(marketing)/verticals/finance/page.tsx",
     "Verified legal intelligence",
     "Statutory intelligence with citations to primary sources"),
    ("app/(marketing)/verticals/finance/page.tsx",
     '"CIVITAS"',
     '"Regulation Registry"'),

    # 2. Legal vertical (curved apostrophe / JSX line)
    ("app/(marketing)/verticals/legal/page.tsx",
     "Civitas Group LLC attorneys translate the technical findings into an Executive Risk Memorandum",
     "Civitas Group LLC compliance analysts translate the technical findings into an Executive Risk Memorandum"),

    # 3. Government vertical (all 5 coverage badges)
    ("app/(marketing)/verticals/government/page.tsx",
     'coverage: "FULL STRUCTURAL COVERAGE"',
     'coverage: "SUPPORTS AGENCY COMPLIANCE"'),

    # 4. Coverage page (no trailing period in source)
    ("app/(marketing)/coverage/page.tsx",
     "Automated: 1,095-day immutable retention exceeds 3-year requirement",
     "Automated: 1,095-day immutable retention exceeds the 3-year immediate-accessibility window; the 6-year total retention under Rule 17a-4 is available via the extended-retention option"),

    # 5. Global patchwork Chicago Municipal Code -> Illinois AI Video Interview Act
    ("app/jurisdictions/global-patchwork/page.tsx",
     'name: "Chicago Municipal Code"',
     'name: "Illinois AI Video Interview Act (820 ILCS 42)"'),

    # 6. Product Clearance (multi-line JSX)
    ("app/product/clearance/page.tsx",
     "Article 6 (risk management) and Article 10 (data governance).",
     "Article 9 (risk management) and Article 10 (data governance)."),
    ("app/product/clearance/page.tsx",
     "Automate Article 13 (transparency to users) and Article 50 (disclosure to",
     "Automate Article 13 (transparency and information to deployers) and Article 50 (disclosure to persons interacting with AI"),

    # 7. Blog HIPAA $1.5M
    ("content/blog/healthcare-provider-reduced-hipaa-risk-by-90-with.md",
     "Under HIPAA, the provider risked $1.5M in annual fines per violation category (42 U.S. Code § 1320d-5) for failing to maintain immutable audit trails or real-time policy enforcement.",
     "Under HIPAA, the provider risked civil penalties up to $2,190,294 annually per identical provision (Tier 4, 2026 inflation-adjusted, 42 U.S.C. § 1320d-5) and criminal penalties up to $250,000 per violation (42 U.S.C. § 1320d-6) for failing to maintain immutable audit trails or real-time policy enforcement."),

    # 8. Blog FERPA/COPPA
    ("content/blog/ferpa-coppa-compliance-trap-edtech-companies.md",
     "- COPPA: $50K per violation for improper data collection from children under 13 (16 CFR § 312.5).",
     "- COPPA: Civil penalties up to $51,744 per violation (inflation-adjusted; 15 U.S.C. § 45(m) via the COPPA Rule, 16 CFR Part 312) for improper data collection from children under 13."),

    # 9. Education US & Vertical (Markdown bolding & curly apostrophes)
    ("content/industry/education/us.md",
     "Start with **FERPA**. It requires **parental consent and data protection** for all student records. Fail, and you’re looking at **$100K per violation**.",
     "Start with **FERPA**. It requires **parental consent and data protection** for all student records—enforced via the DOE complaint process and potential loss of federal funding (FERPA establishes no per-violation civil penalty)."),
    ("content/industry/education/us.md",
     "In 2024, they **fined an edtech company $20M** for COPPA violations.",
     "In 2023, the FTC **fined Amazon $25M** for COPPA violations involving children’s voice recordings."),
    ("content/industry/education/vertical.md",
     "FERPA fines start at $100K per violation. COPPA penalties can hit $50K per incident.",
     "FERPA enforcement can lead to loss of federal funding. COPPA civil penalties can reach $51,744 per violation (inflation-adjusted; 15 U.S.C. § 45(m))."),
    ("content/industry/education/vertical.md",
     "And if you can’t prove compliance? You’re guilty until proven innocent.",
     "And if you can’t prove compliance, enforcement scrutiny escalates rapidly."),

    # 10. FedRAMP Government US & AI US
    ("content/industry/government/us.md",
     "Then there’s the **White House AI Executive Order (2023)**, which now mandates **bias audits, explainability reports, and red-team testing** for all AI systems used by federal agencies.",
     "Meanwhile, **Executive Order 14409 (June 2, 2026)** establishes a voluntary pre-release review framework for covered frontier models and prioritizes cyber defense for federal AI systems without mandating bias audits."),
    ("content/industry/ai/us.md",
     "In 2024, the **White House issued an executive order** on AI safety, requiring **bias audits, explainability, and third-party testing** for high-risk AI systems. In 2025, **Congress is expected to pass a federal AI law**—with **fines and criminal penalties** for non-compliance.",
     "**Executive Order 14409 (June 2, 2026)** establishes a voluntary pre-release review framework for covered frontier models and prioritizes cyber defense for federal AI systems (it does not mandate bias audits). Meanwhile, Congress may pass a federal AI law, though no comprehensive federal statute exists as of December 2026."),

    # 11. Blog GLBA & 2026 Review
    ("content/blog/glba-ai-banks-can-avoid-next-10m-fine.md",
     "In 2024, the Consumer Financial Protection Bureau (CFPB) issued its first AI-specific guidance, warning banks that black-box AI systems could violate GLBA’s Safeguards Rule (15 U.S. Code § 6801).",
     "The CFPB’s Circulars 2022-03 and 2023-03 address adverse action notices for AI credit decisions under ECOA/Regulation B, while GLBA Safeguards Rule (15 U.S.C. § 6801; 16 CFR Part 314) enforcement is handled by the FTC and federal banking agencies."),
    ("content/blog/2026-review-biggest-ai-compliance-lessons.md",
     "- FTC Guidance: New rules for AI transparency and bias mitigation.",
     "- FTC Guidance: Continued enforcement and business guidance on AI claims and data practices (no new AI-specific rule)."),
    ("content/blog/2026-review-biggest-ai-compliance-lessons.md",
     "- HHS Audits: Expanded to include AI-driven healthcare tools,",
     "- HHS OCR: Existing audit and enforcement authority reaches AI-driven healthcare tools,"),

    # 12. Industry Finance EU, Healthcare EU, Healthcare US, Finance US, Enterprise US, Healthcare Vertical
    ("content/industry/finance/eu.md",
     "And the **EU AI Act's high-risk obligations** for financial AI begin **August 2026**.",
     "And the **EU AI Act's high-risk obligations** for financial AI begin **December 2, 2027** ([Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng))."),
    ("content/industry/finance/eu.md",
     "satisfying GDPR Article 44-49 transfer requirements and DORA's **data residency mandates** simultaneously.",
     "satisfying GDPR Chapter V (Articles 44–49) transfer requirements and contractual data-residency commitments simultaneously."),
    ("content/industry/healthcare/eu.md",
     "**High-risk obligations**—including healthcare AI under Annex III—take effect **August 2, 2026**. The **EDPB** has designated healthcare AI as a **priority enforcement area**. And the **European Medicines Agency (EMA)** is developing **AI-specific pharmacovigilance requirements** that will layer on top of existing frameworks.",
     "**High-risk obligations**—including healthcare AI under Annex III—take effect **December 2, 2027** ([Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng)), with Annex I medical-device AI following on **August 2, 2028**. The **EDPB** has issued opinions on AI models and GDPR processing and coordinates member-state enforcement, while the **European Medicines Agency (EMA)** has published a reflection paper on AI in the medicinal product lifecycle."),
    ("content/industry/healthcare/us.md",
     "or **California's CCPA** ($10K per incident),",
     "or **California's CCPA** ($2,663 per violation; $7,988 for intentional or minor-related violations),"),
    ("content/industry/healthcare/us.md",
     "EXFCT doesn't just **help** with healthcare compliance—it **guarantees** it.",
     "EXFCT provides the structural evidence layer for healthcare compliance."),
    ("content/industry/finance/us.md",
     "Start with **GLBA**. It requires **immutable records** of every financial transaction involving nonpublic personal information.",
     "Start with **GLBA’s Safeguards Rule**. It requires institutions to secure nonpublic personal information, and examiners expect retrievable records of AI-driven decisions touching customer data."),
    ("content/industry/finance/us.md",
     "EXFCT does not just help with financial compliance—it **guarantees** it.",
     "EXFCT provides the structural evidence layer for financial compliance."),
    ("content/industry/enterprise/us.md",
     "In 2024, the **FTC fined a company $25M** for AI-related unfair practices.",
     "In 2023, the **FTC fined Amazon $25M** for COPPA violations involving children’s voice recordings—a reminder that AI-adjacent data practices draw enforcement."),
    ("content/industry/healthcare/vertical.md",
     "And if you can’t prove compliance? You’re guilty until proven innocent.",
     "And if you can’t prove compliance, enforcement scrutiny escalates rapidly."),

    # 13. Webinar & Whitepapers
    ("content/webinars/health-ai-compliance-time-bomb.md",
     "EXFCT doesn’t just **help** with compliance—it **guarantees** it.",
     "EXFCT provides the structural evidence layer for compliance."),
    ("content/whitepapers/cost-of-inaction.md",
     "| 802 (18 USC 1526) | Knowing violation of recordkeeping | $1,000,000 and 10 years imprisonment |",
     "| 802 (18 U.S.C. § 1520) | Destruction or falsification of corporate audit records | Fines and up to 10 years imprisonment (18 U.S.C. § 1519 obstruction carries up to 20 years) |"),
    ("content/whitepapers/cost-of-inaction.md",
     "Clearance prevents willful-neglect findings",
     "Clearance supports prevention of willful-neglect findings"),
    ("content/whitepapers/inference-time-enforcement.md",
     "Sidecar captures input/output",
     "The sidecar agent captures input/output"),

    # 14. Marketing Clearance & SplitSlider & Docket & WhyRtfct
    ("app/(marketing)/clearance/page.tsx",
     "each carrying rtfct, the VLT",
     "each carrying exfct, the VLT"),
    ("components/SplitSlider.tsx",
     '"Voluntary" 30-day federal review. Your models are now in the permanent record.',
     '"Voluntary" 30-day federal review. Submitted model documentation enters the federal record.'),
    ("content/docket/delphia-global-predictions-ai-washing.md",
     "An OES-compliant log",
     "An exfct CAR-compliant log"),
    ("content/docket/delphia-global-predictions-ai-washing.md",
     "a properly maintained OES log",
     "a properly maintained exfct CAR log"),
    ("app/(marketing)/why-rtfct/page.tsx",
     'eyebrow={"Why Rtfct"}',
     'eyebrow={"Why EXFCT"}'),
]

applied = 0
missed = []
for rel, old, new in PATCHES:
    p = Path(rel)
    if not p.exists():
        missed.append((rel, "FILE_MISSING", old[:45]))
        continue
    txt = p.read_text()
    if old in txt:
        p.write_text(txt.replace(old, new))
        applied += 1
        print(f"[OK] {rel}: {old[:48]}...")
    elif new in txt:
        print(f"[ALREADY] {rel}: {new[:48]}...")
    else:
        missed.append((rel, "NOT_FOUND", old[:60]))

print(f"\nRound-2 applied: {applied}, missed: {len(missed)}")
for m in missed:
    print("  MISSED:", m)