// Pure ROI calculation helpers for comparing commercial per-token LLM APIs
// against fixed-cost EU bare-metal hosting for self-hosted open-weight models.
// All reference rates are illustrative public benchmarks dated December 2026
// and displayed transparently alongside the result.

export type WorkloadProfileId = 'light' | 'coding-rag' | 'agents';
export type ApiTierId = 'mid' | 'frontier';
export type HardwareTierId = 'cpu' | 'gpu';

export interface WorkloadProfile {
  id: WorkloadProfileId;
  tokensPerUserMillions: number;
}

export interface ApiTier {
  id: ApiTierId;
  // Blended EUR per 1M tokens assuming 75% input / 25% output.
  eurPerMillionBlended: number;
  inputEurPerMillion: number;
  outputEurPerMillion: number;
}

export interface HardwareTier {
  id: HardwareTierId;
  monthlyEur: number;
}

export const WORKLOAD_PROFILES: Record<WorkloadProfileId, WorkloadProfile> = {
  light: { id: 'light', tokensPerUserMillions: 1.5 },
  'coding-rag': { id: 'coding-rag', tokensPerUserMillions: 8 },
  agents: { id: 'agents', tokensPerUserMillions: 25 },
};

// Public commercial API order-of-magnitude benchmarks (EUR, 75% input / 25% output, Dec 2026).
export const API_TIERS: Record<ApiTierId, ApiTier> = {
  mid: {
    id: 'mid',
    inputEurPerMillion: 2.5,
    outputEurPerMillion: 10.5,
    eurPerMillionBlended: 4.5,
  },
  frontier: {
    id: 'frontier',
    inputEurPerMillion: 4.5,
    outputEurPerMillion: 19.5,
    eurPerMillionBlended: 8.25,
  },
};

// Illustrative EU bare-metal monthly server rental benchmarks (Dec 2026).
export const HARDWARE_TIERS: Record<HardwareTierId, HardwareTier> = {
  cpu: { id: 'cpu', monthlyEur: 180 },
  gpu: { id: 'gpu', monthlyEur: 450 },
};

export interface AiRoiInput {
  users: number;
  workload: WorkloadProfileId;
  apiTier: ApiTierId;
  hardware: HardwareTierId;
}

export interface AiRoiEstimate {
  users: number;
  monthlyTokensMillions: number;
  monthlyApiEur: number;
  annualApiEur: number;
  monthlySelfHostedEur: number;
  annualSelfHostedEur: number;
  monthlySavingsEur: number;
  annualSavingsEur: number;
  effectiveEurPerMillion: number;
  breakEvenUsers: number;
}

export function clampUsers(value: number): number {
  if (!Number.isFinite(value)) return 25;
  return Math.min(500, Math.max(1, Math.round(value)));
}

export function estimateAiRoi(input: AiRoiInput): AiRoiEstimate {
  const users = clampUsers(input.users);
  const profile = WORKLOAD_PROFILES[input.workload];
  const api = API_TIERS[input.apiTier];
  const hardware = HARDWARE_TIERS[input.hardware];

  const monthlyTokensMillions = Number(
    (users * profile.tokensPerUserMillions).toFixed(1),
  );
  const monthlyApiEur = Math.round(
    monthlyTokensMillions * api.eurPerMillionBlended,
  );
  const annualApiEur = monthlyApiEur * 12;
  const monthlySelfHostedEur = hardware.monthlyEur;
  const annualSelfHostedEur = monthlySelfHostedEur * 12;
  const monthlySavingsEur = monthlyApiEur - monthlySelfHostedEur;
  const annualSavingsEur = monthlySavingsEur * 12;
  const effectiveEurPerMillion = Number(
    (monthlySelfHostedEur / monthlyTokensMillions).toFixed(2),
  );
  const costPerUserApi =
    profile.tokensPerUserMillions * api.eurPerMillionBlended;
  const breakEvenUsers = Math.max(
    1,
    Math.ceil(monthlySelfHostedEur / costPerUserApi),
  );

  return {
    users,
    monthlyTokensMillions,
    monthlyApiEur,
    annualApiEur,
    monthlySelfHostedEur,
    annualSelfHostedEur,
    monthlySavingsEur,
    annualSavingsEur,
    effectiveEurPerMillion,
    breakEvenUsers,
  };
}
