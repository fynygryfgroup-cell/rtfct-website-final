export interface FunnelStage {
  step: number;
  slug: 'foundation' | 'capabilities' | 'confirm' | 'msa' | 'sign' | 'pay' | 'access';
  label: string;
  subbarText: string;
}

export const FUNNEL_STAGES: FunnelStage[] = [
  { step: 1, slug: 'foundation', label: 'FOUNDATION', subbarText: 'STAGE 01 OF 07 — FOUNDATION' },
  { step: 2, slug: 'capabilities', label: 'CAPABILITIES', subbarText: 'STAGE 02 OF 07 — CAPABILITIES' },
  { step: 3, slug: 'confirm', label: 'CONFIRM', subbarText: 'STAGE 03 OF 07 — CONFIRM' },
  { step: 4, slug: 'msa', label: 'MSA', subbarText: 'STAGE 04 OF 07 — MSA' },
  { step: 5, slug: 'sign', label: 'SIGN', subbarText: 'STAGE 05 OF 07 — SIGN' },
  { step: 6, slug: 'pay', label: 'PAY', subbarText: 'STAGE 06 OF 07 — PAY' },
  { step: 7, slug: 'access', label: 'ACCESS', subbarText: 'STAGE 07 OF 07 — ACCESS' },
];
