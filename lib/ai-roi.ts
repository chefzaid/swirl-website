// Pure ROI & cluster-sizing helpers comparing commercial per-token LLM APIs
// (and optional AI seat subscriptions) against dedicated EU bare-metal AI
// servers sized realistically by concurrent user load.
//
// All figures are illustrative benchmarks dated December 2026 and displayed
// transparently alongside the estimate (not a binding price quote).

export type WorkloadProfileId = 'chat-rag' | 'coding-rag' | 'agents';
export type ApiTierId = 'balanced' | 'frontier';
export type HardwareTierId = 'standard' | 'high-throughput';

export interface WorkloadProfile {
  id: WorkloadProfileId;
  // Effective billed millions of tokens per active user per month (grounded in
  // 2026 enterprise telemetry: daily coding agents average $150-$500+/dev/mo).
  tokensPerUserMillions: number;
  // Realistic active team users per server class (assuming ~20-30% peak
  // concurrency with continuous batching and KV-cache headroom).
  usersPerNode: Record<HardwareTierId, number>;
}

export interface ApiTier {
  id: ApiTierId;
  // Blended EUR per 1M effective tokens at a 75% input / 25% output split.
  inputEurPerMillion: number;
  outputEurPerMillion: number;
  eurPerMillionBlended: number;
}

export interface HardwareTier {
  id: HardwareTierId;
  serverRentalEur: number;
  platformMarginEur: number;
  monthlyEurPerNode: number;
}

// Commercial AI seat subscription benchmark (e.g. team chat / IDE copilot seat).
export const SEAT_SUBSCRIPTION_EUR_PER_USER = 35;

export const WORKLOAD_PROFILES: Record<WorkloadProfileId, WorkloadProfile> = {
  'chat-rag': {
    id: 'chat-rag',
    tokensPerUserMillions: 25,
    usersPerNode: { standard: 35, 'high-throughput': 70 },
  },
  'coding-rag': {
    id: 'coding-rag',
    tokensPerUserMillions: 65,
    usersPerNode: { standard: 20, 'high-throughput': 40 },
  },
  agents: {
    id: 'agents',
    tokensPerUserMillions: 130,
    usersPerNode: { standard: 12, 'high-throughput': 25 },
  },
};

// Public 2026 commercial LLM API benchmarks (EUR, 75% input / 25% output):
// - Balanced tier (Sonnet / GPT-5/6 balanced class): ~€1.90 in / €9.50 out -> €3.80/1M
// - Frontier reasoning tier (Opus / flagship class): ~€3.80 in / €19.00 out -> €7.60/1M
export const API_TIERS: Record<ApiTierId, ApiTier> = {
  balanced: {
    id: 'balanced',
    inputEurPerMillion: 1.9,
    outputEurPerMillion: 9.5,
    eurPerMillionBlended: 3.8,
  },
  frontier: {
    id: 'frontier',
    inputEurPerMillion: 3.8,
    outputEurPerMillion: 19,
    eurPerMillionBlended: 7.6,
  },
};

// Illustrative EU dedicated bare-metal GPU server rental + Swirl platform/ops margin:
// - Standard (48-96 GB VRAM, e.g. RTX 6000 / L40S class): ~€900 server + €250 margin = €1,150/mo
// - High-throughput (80-96 GB H100 / Blackwell class): ~€2,050 server + €400 margin = €2,450/mo
export const HARDWARE_TIERS: Record<HardwareTierId, HardwareTier> = {
  standard: {
    id: 'standard',
    serverRentalEur: 900,
    platformMarginEur: 250,
    monthlyEurPerNode: 1150,
  },
  'high-throughput': {
    id: 'high-throughput',
    serverRentalEur: 2050,
    platformMarginEur: 400,
    monthlyEurPerNode: 2450,
  },
};

export interface AiRoiInput {
  users: number;
  workload: WorkloadProfileId;
  apiTier: ApiTierId;
  hardware: HardwareTierId;
  includeSeats?: boolean;
}

export interface AiRoiEstimate {
  users: number;
  nodeCount: number;
  usersPerNode: number;
  maxCapacityUsers: number;
  utilizationPercent: number;
  monthlyTokensMillions: number;
  monthlyApiOnlyEur: number;
  monthlySeatsEur: number;
  monthlyCommercialEur: number;
  annualCommercialEur: number;
  commercialPerUserEur: number;
  monthlyServerRentalEur: number;
  monthlyMarginEur: number;
  monthlySelfHostedEur: number;
  annualSelfHostedEur: number;
  selfHostedPerUserEur: number;
  monthlySavingsEur: number;
  annualSavingsEur: number;
  effectiveEurPerMillion: number;
  breakEvenUsers: number;
}

export function clampUsers(value: number): number {
  if (!Number.isFinite(value)) return 25;
  return Math.min(250, Math.max(1, Math.round(value)));
}

export function estimateAiRoi(input: AiRoiInput): AiRoiEstimate {
  const users = clampUsers(input.users);
  const includeSeats = input.includeSeats ?? true;
  const profile = WORKLOAD_PROFILES[input.workload];
  const api = API_TIERS[input.apiTier];
  const hardware = HARDWARE_TIERS[input.hardware];

  const usersPerNode = profile.usersPerNode[input.hardware];
  const nodeCount = Math.max(1, Math.ceil(users / usersPerNode));
  const maxCapacityUsers = nodeCount * usersPerNode;
  const utilizationPercent = Math.round((users / maxCapacityUsers) * 100);

  const monthlyTokensMillions = Number(
    (users * profile.tokensPerUserMillions).toFixed(1),
  );
  const monthlyApiOnlyEur = Math.round(
    monthlyTokensMillions * api.eurPerMillionBlended,
  );
  const monthlySeatsEur = includeSeats
    ? users * SEAT_SUBSCRIPTION_EUR_PER_USER
    : 0;
  const monthlyCommercialEur = monthlyApiOnlyEur + monthlySeatsEur;
  const annualCommercialEur = monthlyCommercialEur * 12;
  const commercialPerUserEur = Math.round(monthlyCommercialEur / users);

  const monthlyServerRentalEur = nodeCount * hardware.serverRentalEur;
  const monthlyMarginEur = nodeCount * hardware.platformMarginEur;
  const monthlySelfHostedEur = nodeCount * hardware.monthlyEurPerNode;
  const annualSelfHostedEur = monthlySelfHostedEur * 12;
  const selfHostedPerUserEur = Math.round(monthlySelfHostedEur / users);

  const monthlySavingsEur = monthlyCommercialEur - monthlySelfHostedEur;
  const annualSavingsEur = monthlySavingsEur * 12;
  const effectiveEurPerMillion = Number(
    (monthlySelfHostedEur / monthlyTokensMillions).toFixed(2),
  );

  const costPerUserCommercial =
    profile.tokensPerUserMillions * api.eurPerMillionBlended +
    (includeSeats ? SEAT_SUBSCRIPTION_EUR_PER_USER : 0);
  const breakEvenUsers = Math.max(
    1,
    Math.ceil(hardware.monthlyEurPerNode / costPerUserCommercial),
  );

  return {
    users,
    nodeCount,
    usersPerNode,
    maxCapacityUsers,
    utilizationPercent,
    monthlyTokensMillions,
    monthlyApiOnlyEur,
    monthlySeatsEur,
    monthlyCommercialEur,
    annualCommercialEur,
    commercialPerUserEur,
    monthlyServerRentalEur,
    monthlyMarginEur,
    monthlySelfHostedEur,
    annualSelfHostedEur,
    selfHostedPerUserEur,
    monthlySavingsEur,
    annualSavingsEur,
    effectiveEurPerMillion,
    breakEvenUsers,
  };
}
