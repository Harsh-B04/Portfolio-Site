import { test } from 'node:test';
import assert from 'node:assert/strict';
import { oee, makeVsBuy, breakEven, brakeBias, testScore } from './calc.ts';

const r1 = (x: number) => Math.round(x * 1000) / 10; // fraction → % with 1 decimal

test('OEE defaults give A=90.6%, P=86.5%, Q=97%', () => {
  const o = oee(45, 52, 3);
  assert.equal(r1(o.a), 90.6);
  assert.equal(r1(o.p), 86.5);
  assert.equal(r1(o.q), 97);
  assert.equal(r1(o.value), 76.1);
  assert.equal(o.verdict, 'Typical plant (60–85%)');
  assert.equal(o.biggestLoss, 'performance (slow cycles)');
  assert.equal(Math.round(o.goodParts), 487);
});

test('OEE edges: perfect shift is world-class, faster-than-ideal cycles cap performance at 100%', () => {
  assert.equal(oee(0, 45, 0).verdict, 'World-class (≥ 85%)');
  assert.equal(oee(0, 40, 0).p, 1);
  assert.equal(oee(180, 90, 20).verdict, 'Needs work (< 60%)');
});

test('make vs buy: defaults favour buying, quality-only favours making, near-ties ask for a pilot', () => {
  const d = makeVsBuy({ cost: 40, quality: 30, lead: 15, capacity: 15 });
  assert.equal(d.make.toFixed(2), '6.75');
  assert.equal(d.buy.toFixed(2), '7.40');
  assert.equal(d.decision, 'Buy from supplier');
  assert.equal(makeVsBuy({ cost: 0, quality: 100, lead: 0, capacity: 0 }).decision, 'Make in-house');
  assert.equal(makeVsBuy({ cost: 0, quality: 50, lead: 0, capacity: 20 }).decision, 'Too close: run a pilot');
  assert.equal(makeVsBuy({ cost: 0, quality: 0, lead: 0, capacity: 0 }).decision, 'Too close: run a pilot');
});

test('break-even: ₹18 L tooling breaks even at 5,000 parts', () => {
  const b = breakEven(18, 6000);
  assert.equal(b.breakEvenVolume, 5000);
  assert.equal(b.cheaper, 'making in-house');
  assert.equal(b.savingLakh.toFixed(1), '3.6');
  assert.equal(breakEven(18, 4000).cheaper, 'outsourcing');
});

test('brake bias: 42% / 0.9 g / μ 1.1 gives 66% front, and grip caps the deceleration', () => {
  const b = brakeBias(42, 0.9, 1.1);
  assert.equal(Math.round(b.front), 66);
  assert.equal(b.overGrip, false);
  const o = brakeBias(42, 1.3, 1.1);
  assert.equal(o.overGrip, true);
  assert.equal(o.effectiveDecel, 1.1);
  assert.equal(Math.round(o.front), 72);
  assert.equal(brakeBias(55, 1.5, 1.5).front, 95);
});

test('Attrack demo: both students score 62 with opposite profiles', () => {
  const a = testScore(32, 4), b = testScore(34, 12);
  assert.equal(a.score, 62);
  assert.equal(b.score, 62);
  assert.equal(a.skipped, 14);
  assert.equal(b.skipped, 4);
  assert.equal(a.accuracy, 89);
  assert.equal(b.accuracy, 74);
});
