// Interactive exposure assessment (/exposure). Every law below was checked against
// its official source; `source` is the link shown to the visitor.
import { RECORD_TIERS, type RecordTier } from '@/lib/plans'

export type Region = 'eu' | 'uk' | 'ca' | 'co' | 'il' | 'nyc' | 'tx' | 'us-other'
export type Industry = 'healthcare' | 'finance' | 'legal' | 'government' | 'other'
export type UseCase = 'hiring' | 'credit' | 'medical' | 'consequential' | 'chatbot' | 'genai-public' | 'emotion-workplace' | 'social-scoring'
export type Role = 'build' | 'deploy' | 'fine-tune' | 'frontier'

export interface Answers {
  regions: Region[]
  industries: Industry[]
  useCases: UseCase[]
  roles: Role[]
  systems: number
}

export const EMPTY_ANSWERS: Answers = { regions: [], industries: [], useCases: [], roles: [], systems: 1 }

export const REGION_OPTIONS: { id: Region; label: string }[] = [
  { id: 'eu', label: 'European Union' },
  { id: 'uk', label: 'United Kingdom' },
  { id: 'ca', label: 'California' },
  { id: 'co', label: 'Colorado' },
  { id: 'il', label: 'Illinois' },
  { id: 'nyc', label: 'New York City' },
  { id: 'tx', label: 'Texas' },
  { id: 'us-other', label: 'Other US states' },
]
export const INDUSTRY_OPTIONS: { id: Industry; label: string }[] = [
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'finance', label: 'Financial services' },
  { id: 'legal', label: 'Legal services' },
  { id: 'government', label: 'Government contractor' },
  { id: 'other', label: 'Other' },
]
export const USE_CASE_OPTIONS: { id: UseCase; label: string }[] = [
  { id: 'hiring', label: 'Hiring, promotion or firing' },
  { id: 'credit', label: 'Credit scoring or lending' },
  { id: 'medical', label: 'Diagnosis or treatment support' },
  { id: 'consequential', label: 'Housing, insurance or education decisions' },
  { id: 'chatbot', label: 'Customer-facing chatbot' },
  { id: 'genai-public', label: 'Public generative AI (images, audio, video)' },
  { id: 'emotion-workplace', label: 'Emotion recognition at work or school' },
  { id: 'social-scoring', label: 'Scoring people on social behaviour' },
]
export const ROLE_OPTIONS: { id: Role; label: string }[] = [
  { id: 'build', label: 'We build AI systems' },
  { id: 'deploy', label: 'We use third-party AI' },
  { id: 'fine-tune', label: 'We fine-tune or modify models' },
  { id: 'frontier', label: 'We train frontier models' },
]

export type Severity = 'prohibited' | 'high' | 'standard' | 'voluntary'

export interface Law {
  id: string
  name: string
  citation: string
  /** ISO date the obligation applies from. */
  date: string
  severity: Severity
  penalty: string
  obligations: string[]
  /** Clearance policy pack that enforces it, or null when it is only recorded in VLT. */
  pack: string | null
  source: string
  applies: (a: Answers) => boolean
}

const any = <T,>(xs: T[], ys: T[]) => xs.some((x) => ys.includes(x))
const usAny = (a: Answers) => any(a.regions, ['ca', 'co', 'il', 'nyc', 'tx', 'us-other'])
const EU_AI_ACT = 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng'

export const LAWS: Law[] = [
  {
    id: 'eu-aia-prohibited',
    name: 'EU AI Act: prohibited practices',
    citation: 'Regulation (EU) 2024/1689, Art. 5',
    date: '2025-02-02',
    severity: 'prohibited',
    penalty: 'Up to €35M or 7% of worldwide turnover (Art. 99(3))',
    obligations: ['Stop the practice: social scoring and emotion recognition at work or school are banned', 'Keep evidence the system was withdrawn'],
    pack: 'eu-ai-act',
    source: EU_AI_ACT,
    applies: (a) => a.regions.includes('eu') && any(a.useCases, ['social-scoring', 'emotion-workplace']),
  },
  {
    id: 'eu-aia-transparency',
    name: 'EU AI Act: transparency duties',
    citation: 'Regulation (EU) 2024/1689, Art. 50',
    date: '2026-08-02',
    severity: 'standard',
    penalty: 'Up to €15M or 3% of worldwide turnover (Art. 99(4))',
    obligations: ['Tell people they are talking to an AI', 'Mark AI-generated content as machine-made'],
    pack: 'eu-ai-act',
    source: EU_AI_ACT,
    applies: (a) => a.regions.includes('eu') && any(a.useCases, ['chatbot', 'genai-public']),
  },
  {
    id: 'eu-aia-high-risk',
    name: 'EU AI Act: high-risk systems (Annex III)',
    citation: 'Regulation (EU) 2024/1689, Arts. 9–15, 26 and Annex III',
    date: '2027-12-02',
    severity: 'high',
    penalty: 'Up to €15M or 3% of worldwide turnover (Art. 99(4))',
    obligations: ['Risk management and logging for the system’s lifetime', 'Human oversight of each decision', 'Technical documentation and record-keeping'],
    pack: 'eu-ai-act',
    source: EU_AI_ACT,
    applies: (a) => a.regions.includes('eu') && any(a.useCases, ['hiring', 'credit', 'consequential', 'medical']),
  },
  {
    id: 'gdpr-art22',
    name: 'GDPR: automated decisions',
    citation: 'Regulation (EU) 2016/679, Art. 22',
    date: '2018-05-25',
    severity: 'high',
    penalty: 'Up to €20M or 4% of worldwide turnover (Art. 83(5))',
    obligations: ['Give people a human review of significant automated decisions', 'Explain the logic involved'],
    pack: 'gdpr',
    source: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng',
    applies: (a) => a.regions.includes('eu') && any(a.useCases, ['hiring', 'credit', 'consequential', 'medical']),
  },
  {
    id: 'eu-dora',
    name: 'DORA: digital operational resilience',
    citation: 'Regulation (EU) 2022/2554',
    date: '2025-01-17',
    severity: 'standard',
    penalty: 'Set by each national financial supervisor',
    obligations: ['Register and risk-manage third-party AI providers', 'Keep incident records'],
    pack: null,
    source: 'https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng',
    applies: (a) => a.regions.includes('eu') && a.industries.includes('finance'),
  },
  {
    id: 'uk-gdpr-art22',
    name: 'UK GDPR: automated decisions',
    citation: 'UK GDPR Art. 22, as amended by the Data (Use and Access) Act 2025',
    date: '2018-05-25',
    severity: 'high',
    penalty: 'Up to £17.5M or 4% of worldwide turnover',
    obligations: ['Safeguards for significant automated decisions', 'Let people contest a decision and reach a human'],
    pack: 'uk-ai',
    source: 'https://www.legislation.gov.uk/ukpga/2025/18/contents',
    applies: (a) => a.regions.includes('uk') && any(a.useCases, ['hiring', 'credit', 'consequential', 'medical']),
  },
  {
    id: 'co-sb26-189',
    name: 'Colorado ADMT Act',
    citation: 'Colorado SB 26-189 (signed May 14, 2026)',
    date: '2027-01-01',
    severity: 'high',
    penalty: 'Enforced by the Colorado Attorney General',
    obligations: ['Notice before an automated consequential decision', 'Developer documentation to deployers', 'Opt-out and appeal rights'],
    pack: 'us-state-ai',
    source: 'https://leg.colorado.gov/bills/sb26-189',
    applies: (a) => a.regions.includes('co') && any(a.useCases, ['hiring', 'credit', 'consequential', 'medical']),
  },
  {
    id: 'ca-feha-ads',
    name: 'California automated-decision employment rules',
    citation: 'Cal. Code Regs. tit. 2, § 11008 et seq.',
    date: '2025-10-01',
    severity: 'high',
    penalty: 'Civil-rights liability under FEHA',
    obligations: ['Test hiring tools for discrimination', 'Keep automated-decision records for four years'],
    pack: 'us-ca-ai',
    source: 'https://calcivilrights.ca.gov/civilrightscouncil/',
    applies: (a) => a.regions.includes('ca') && a.useCases.includes('hiring'),
  },
  {
    id: 'ca-sb942',
    name: 'California AI Transparency Act',
    citation: 'Cal. Bus. & Prof. Code § 22757 et seq. (SB 942, amended by AB 853, Ch. 674, Stats. 2025)',
    date: '2026-08-02',
    severity: 'standard',
    penalty: '$5,000 per violation per day',
    obligations: ['Offer a free AI-detection tool', 'Embed provenance disclosures in generated media'],
    pack: 'us-ca-ai',
    source: 'https://legiscan.com/CA/bill/AB853/2025',
    applies: (a) => a.regions.includes('ca') && a.useCases.includes('genai-public') && any(a.roles, ['build', 'fine-tune', 'frontier']),
  },
  {
    id: 'ca-ccpa-admt',
    name: 'California CCPA regulations (ADMT, risk assessments)',
    citation: 'Cal. Code Regs. tit. 11, § 7000 et seq. (approved Sept 22, 2025)',
    date: '2026-01-01',
    severity: 'standard',
    penalty: 'Up to $7,988 per intentional violation (CPPA adjusted)',
    obligations: ['Pre-use notice and opt-out for significant automated decisions', 'Risk assessments for high-risk processing'],
    pack: 'us-ca-ai',
    source: 'https://cppa.ca.gov/regulations/ccpa_updates.html',
    applies: (a) => a.regions.includes('ca') && any(a.useCases, ['hiring', 'credit', 'consequential', 'medical']),
  },
  {
    id: 'il-hb3773',
    name: 'Illinois Human Rights Act: AI in employment',
    citation: '775 ILCS 5/2-102(L) (Public Act 103-0804)',
    date: '2026-01-01',
    severity: 'high',
    penalty: 'Civil-rights liability under the Illinois Human Rights Act',
    obligations: ['Notify employees when AI is used in employment decisions', 'Do not use ZIP code as a proxy for protected classes'],
    pack: null,
    source: 'https://www.ilga.gov/legislation/publicacts/fulltext.asp?Name=103-0804',
    applies: (a) => a.regions.includes('il') && a.useCases.includes('hiring'),
  },
  {
    id: 'nyc-ll144',
    name: 'NYC automated employment decision tools',
    citation: 'NYC Local Law 144 of 2021, Admin. Code §§ 20-870–20-874',
    date: '2023-07-05',
    severity: 'high',
    penalty: '$500–$1,500 per violation',
    obligations: ['Independent bias audit every year', 'Publish the audit and notify candidates'],
    pack: 'us-state-ai',
    source: 'https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page',
    applies: (a) => a.regions.includes('nyc') && a.useCases.includes('hiring'),
  },
  {
    id: 'tx-traiga',
    name: 'Texas Responsible AI Governance Act',
    citation: 'Texas HB 149 (89th Leg.), Bus. & Com. Code ch. 551–554',
    date: '2026-01-01',
    severity: 'standard',
    penalty: 'Up to $200,000 per uncurable violation',
    obligations: ['No AI built to manipulate, discriminate or incite harm', 'Disclose AI use in government and health services'],
    pack: 'us-state-ai',
    source: 'https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=HB149',
    applies: (a) => a.regions.includes('tx'),
  },
  {
    id: 'hipaa',
    name: 'HIPAA Privacy Rule',
    citation: '45 CFR Part 164, Subpart E',
    date: '2003-04-14',
    severity: 'high',
    penalty: 'Tiered civil penalties per violation (45 CFR 160.404)',
    obligations: ['Business associate agreement with every AI vendor that sees PHI', 'Minimum-necessary use of patient data'],
    pack: 'hipaa',
    source: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E',
    applies: (a) => usAny(a) && a.industries.includes('healthcare'),
  },
  {
    id: 'aca-1557',
    name: 'ACA Section 1557: patient care decision tools',
    citation: '45 CFR 92.210',
    date: '2025-05-01',
    severity: 'high',
    penalty: 'Loss of federal funding; HHS OCR enforcement',
    obligations: ['Identify tools that use race, sex, age or disability', 'Mitigate discrimination risk in each tool'],
    pack: null,
    source: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-A/part-92/subpart-C/section-92.210',
    applies: (a) => usAny(a) && a.industries.includes('healthcare') && a.useCases.includes('medical'),
  },
  {
    id: 'ecoa-reg-b',
    name: 'ECOA / Regulation B: adverse action',
    citation: '15 U.S.C. 1691; 12 CFR 1002.9',
    date: '1977-03-23',
    severity: 'high',
    penalty: 'Actual and punitive damages; CFPB enforcement',
    obligations: ['Give specific reasons for every credit denial, even from a model', 'No discrimination on protected characteristics'],
    pack: null,
    source: 'https://www.ecfr.gov/current/title-12/chapter-X/part-1002/section-1002.9',
    applies: (a) => usAny(a) && a.useCases.includes('credit'),
  },
  {
    id: 'eo-14409',
    name: 'Executive Order 14409: frontier AI security',
    citation: 'Executive Order 14409 (91 FR, June 5, 2026)',
    date: '2026-06-05',
    severity: 'voluntary',
    penalty: 'Voluntary framework; no direct penalties',
    obligations: ['Optional federal review of covered frontier models', 'Coordinate vulnerability disclosure with CISA'],
    pack: null,
    source: 'https://www.federalregister.gov/documents/2026/06/05/2026-11415/promoting-advanced-artificial-intelligence-innovation-and-security',
    applies: (a) => usAny(a) && (a.roles.includes('frontier') || a.industries.includes('government')),
  },
]

const WEIGHT: Record<Severity, number> = { prohibited: 45, high: 18, standard: 10, voluntary: 3 }

export interface ExposureLaw extends Law {
  inForce: boolean
  daysUntil: number
}

export interface Exposure {
  laws: ExposureLaw[]
  score: number
  band: 'NONE' | 'LOW' | 'ELEVATED' | 'HIGH' | 'CRITICAL'
  covered: number
  plan: RecordTier
}

export function assess(a: Answers, today = new Date()): Exposure {
  const t = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate())
  const laws = LAWS.filter((l) => l.applies(a))
    .map((l) => {
      const daysUntil = Math.ceil((Date.parse(l.date) - t) / 86400000)
      return { ...l, inForce: daysUntil <= 0, daysUntil: Math.max(0, daysUntil) }
    })
    .sort((x, y) => Number(y.inForce) - Number(x.inForce) || WEIGHT[y.severity] - WEIGHT[x.severity] || x.daysUntil - y.daysUntil)
  const raw = laws.reduce((s, l) => s + WEIGHT[l.severity] * (l.inForce ? 1 : 0.6), 0)
  const score = Math.min(100, Math.round(raw * (a.systems > 1 ? 1 + Math.min(a.systems, 10) / 20 : 1)))
  const band = laws.some((l) => l.severity === 'prohibited') || score >= 75 ? 'CRITICAL' : score >= 45 ? 'HIGH' : score >= 20 ? 'ELEVATED' : score > 0 ? 'LOW' : 'NONE'
  return { laws, score, band, covered: laws.filter((l) => l.pack).length, plan: planFor(a.systems) }
}

export function planFor(systems: number): RecordTier {
  return RECORD_TIERS.find((t) => t.suggestedSystems >= systems) ?? RECORD_TIERS[RECORD_TIERS.length - 1]
}

/** Jurisdiction sent with the live prompt test, so the Clearance applies the matching packs. */
export function demoJurisdiction(a: Answers): string {
  if (a.regions.includes('eu')) return 'EU'
  if (a.regions.includes('uk')) return 'UK'
  if (a.regions.includes('ca')) return 'US-CA'
  return a.regions.length ? 'US' : 'EU'
}
