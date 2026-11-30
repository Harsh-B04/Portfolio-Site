// Pure engineering maths for the bench tools. No UI code here, so every formula can be unit-tested.

// ---------- T-01 OEE ----------
export const SHIFT_MIN = 480;
export const IDEAL_CYCLE_S = 45;

export function oee(downtimeMin: number, cycleS: number, scrapPct: number) {
  const a = (SHIFT_MIN - downtimeMin) / SHIFT_MIN;
  const p = Math.min(1, IDEAL_CYCLE_S / cycleS);
  const q = 1 - scrapPct / 100;
  const value = a * p * q;
  const pct = value * 100;
  const losses: [string, number][] = [['availability (downtime)', a], ['performance (slow cycles)', p], ['quality (scrap)', q]];
  losses.sort((x, y) => x[1] - y[1]);
  return {
    a, p, q, value,
    verdict: pct >= 85 ? 'World-class (≥ 85%)' : pct >= 60 ? 'Typical plant (60–85%)' : 'Needs work (< 60%)',
    goodParts: ((SHIFT_MIN - downtimeMin) * 60 / cycleS) * q,
    biggestLoss: losses[0][0],
  };
}

// ---------- T-02 Make vs buy ----------
export type Weights = { cost: number; quality: number; lead: number; capacity: number };
// Illustrative scores out of 10 for each option on each criterion.
export const MAKE_SCORES: Weights = { cost: 6, quality: 9, lead: 7, capacity: 4 };
export const BUY_SCORES: Weights = { cost: 8, quality: 7, lead: 5, capacity: 9 };
export const TOO_CLOSE = 0.15;

export function makeVsBuy(w: Weights) {
  const total = w.cost + w.quality + w.lead + w.capacity || 1;
  const score = (s: Weights) => (s.cost * w.cost + s.quality * w.quality + s.lead * w.lead + s.capacity * w.capacity) / total;
  const make = score(MAKE_SCORES);
  const buy = score(BUY_SCORES);
  const decision = Math.abs(make - buy) < TOO_CLOSE ? 'Too close: run a pilot' : make > buy ? 'Make in-house' : 'Buy from supplier';
  return { make, buy, decision, winner: make >= buy ? 'make' : 'buy' };
}

// ---------- T-03 Capacity break-even ----------
export const IN_HOUSE_PER_PART = 420; // ₹
export const OUTSOURCE_PER_PART = 780; // ₹
export const LAKH = 1e5;

export function breakEven(toolingLakh: number, volume: number, inHouse = IN_HOUSE_PER_PART, outsource = OUTSOURCE_PER_PART) {
  const fixed = toolingLakh * LAKH;
  const breakEvenVolume = fixed / (outsource - inHouse);
  const costMake = fixed + inHouse * volume;
  const costBuy = outsource * volume;
  return {
    fixed, breakEvenVolume, costMake, costBuy,
    cheaper: costMake < costBuy ? 'making in-house' : 'outsourcing',
    savingLakh: Math.abs(costBuy - costMake) / LAKH,
  };
}

// ---------- T-05 Brake bias ----------
export const H_OVER_L = 0.27; // assumed CG height / wheelbase

export function brakeBias(frontStaticPct: number, decelG: number, mu: number, hOverL = H_OVER_L) {
  const effectiveDecel = Math.min(decelG, mu); // tyres can't decelerate harder than their grip
  const front = Math.min(95, frontStaticPct + effectiveDecel * hOverL * 100);
  return { front, rear: 100 - front, effectiveDecel, overGrip: decelG > mu };
}

// ---------- T-07 Attrack demo ----------
export function testScore(correct: number, wrong: number, total = 50, plus = 2, minus = 0.5) {
  return {
    skipped: total - correct - wrong,
    score: correct * plus - wrong * minus,
    accuracy: Math.round((correct / (correct + wrong)) * 100),
  };
}

export const formatIN = (n: number) => Math.round(n).toLocaleString('en-IN');
