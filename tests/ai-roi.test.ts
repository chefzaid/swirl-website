import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  API_TIERS,
  clampUsers,
  estimateAiRoi,
  HARDWARE_TIERS,
  SEAT_SUBSCRIPTION_EUR_PER_USER,
} from '../lib/ai-roi.ts';

void test('blended commercial API rates match the documented 75/25 input-output split', () => {
  for (const tier of Object.values(API_TIERS)) {
    const expected = Number(
      (
        tier.inputEurPerMillion * 0.75 +
        tier.outputEurPerMillion * 0.25
      ).toFixed(2),
    );
    assert.equal(tier.eurPerMillionBlended, expected);
  }
});

void test('hardware tier total equals server rental plus platform margin', () => {
  for (const tier of Object.values(HARDWARE_TIERS)) {
    assert.equal(
      tier.monthlyEurPerNode,
      tier.serverRentalEur + tier.platformMarginEur,
    );
  }
  assert.equal(HARDWARE_TIERS.standard.serverRentalEur, 900);
});

void test('is already financially beneficial starting at 5 users on coding and RAG workloads', () => {
  const withSeats = estimateAiRoi({
    users: 5,
    workload: 'coding-rag',
    apiTier: 'balanced',
    hardware: 'standard',
    includeSeats: true,
  });
  assert.equal(withSeats.nodeCount, 1);
  assert.equal(withSeats.monthlySelfHostedEur, 1150);
  assert.equal(withSeats.monthlySeatsEur, 5 * SEAT_SUBSCRIPTION_EUR_PER_USER);
  assert.equal(withSeats.monthlyApiOnlyEur, 1235);
  assert.equal(withSeats.monthlyCommercialEur, 1410);
  assert.ok(withSeats.monthlySavingsEur > 0);
  assert.equal(withSeats.breakEvenUsers, 5);

  const apiOnly = estimateAiRoi({
    users: 5,
    workload: 'coding-rag',
    apiTier: 'balanced',
    hardware: 'standard',
    includeSeats: false,
  });
  assert.equal(apiOnly.monthlySeatsEur, 0);
  assert.ok(apiOnly.monthlySavingsEur > 0);
  assert.equal(apiOnly.breakEvenUsers, 5);
});

void test('scales server node count realistically between 5 and 100 active users', () => {
  const small = estimateAiRoi({
    users: 5,
    workload: 'coding-rag',
    apiTier: 'balanced',
    hardware: 'standard',
  });
  const medium = estimateAiRoi({
    users: 25,
    workload: 'coding-rag',
    apiTier: 'balanced',
    hardware: 'standard',
  });
  const large = estimateAiRoi({
    users: 100,
    workload: 'coding-rag',
    apiTier: 'balanced',
    hardware: 'standard',
  });
  const largeHighThroughput = estimateAiRoi({
    users: 100,
    workload: 'coding-rag',
    apiTier: 'balanced',
    hardware: 'high-throughput',
  });

  assert.equal(small.nodeCount, 1);
  assert.equal(medium.nodeCount, 2);
  assert.equal(large.nodeCount, 5);
  assert.equal(large.monthlySelfHostedEur, 5 * 1150);
  assert.equal(large.maxCapacityUsers, 100);
  assert.equal(large.utilizationPercent, 100);
  assert.equal(largeHighThroughput.nodeCount, 3);
  assert.ok(large.monthlySavingsEur > small.monthlySavingsEur);
});

void test('honestly reports negative savings below break-even on tiny light workloads', () => {
  const result = estimateAiRoi({
    users: 3,
    workload: 'chat-rag',
    apiTier: 'balanced',
    hardware: 'standard',
  });
  assert.equal(result.nodeCount, 1);
  assert.ok(result.monthlySavingsEur < 0);
  assert.equal(result.breakEvenUsers, 9);
});

void test('clamps user counts to safe finite bounds', () => {
  assert.equal(clampUsers(Number.NaN), 25);
  assert.equal(clampUsers(0), 1);
  assert.equal(clampUsers(-10), 1);
  assert.equal(clampUsers(9999), 250);
  assert.equal(clampUsers(42.6), 43);
});
