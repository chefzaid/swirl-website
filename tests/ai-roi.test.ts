import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  API_TIERS,
  clampUsers,
  estimateAiRoi,
  HARDWARE_TIERS,
} from '../lib/ai-roi.ts';

void test('blended commercial API rates match the documented 75/25 input-output split', () => {
  for (const tier of Object.values(API_TIERS)) {
    const expected =
      tier.inputEurPerMillion * 0.75 + tier.outputEurPerMillion * 0.25;
    assert.equal(tier.eurPerMillionBlended, expected);
  }
});

void test('calculates monthly and annual savings for a typical coding and RAG team', () => {
  const result = estimateAiRoi({
    users: 25,
    workload: 'coding-rag',
    apiTier: 'mid',
    hardware: 'cpu',
  });
  assert.equal(result.monthlyTokensMillions, 200);
  assert.equal(result.monthlyApiEur, 900);
  assert.equal(result.monthlySelfHostedEur, HARDWARE_TIERS.cpu.monthlyEur);
  assert.equal(result.monthlySavingsEur, 720);
  assert.equal(result.annualSavingsEur, 8640);
  assert.equal(result.effectiveEurPerMillion, 0.9);
  assert.equal(result.breakEvenUsers, 5);
});

void test('honestly reports negative savings below break-even on tiny workloads', () => {
  const result = estimateAiRoi({
    users: 2,
    workload: 'light',
    apiTier: 'mid',
    hardware: 'gpu',
  });
  assert.equal(result.monthlyTokensMillions, 3);
  assert.equal(result.monthlyApiEur, 14);
  assert.ok(result.monthlySavingsEur < 0);
  assert.equal(result.breakEvenUsers, 67);
});

void test('clamps user counts to safe finite bounds', () => {
  assert.equal(clampUsers(Number.NaN), 25);
  assert.equal(clampUsers(0), 1);
  assert.equal(clampUsers(-10), 1);
  assert.equal(clampUsers(9999), 500);
  assert.equal(clampUsers(42.6), 43);
});
