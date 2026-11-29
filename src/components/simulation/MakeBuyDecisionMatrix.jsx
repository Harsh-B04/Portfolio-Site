import React, { useState } from 'react';
import { Scale } from 'lucide-react';

const DISCLAIMER = "Illustrative demo — generic methodology, example data only, not Hero MotoCorp figures";

// Two illustrative components with preset base scores (1-10)
const COMPONENTS = [
  {
    name: "Cylinder Block Machining",
    scores: { cost: 5, quality: 9, leadTime: 8, capacity: 4, risk: 8 },
    makeScores: { cost: 8, quality: 9, leadTime: 5, capacity: 3, risk: 9 },
  },
  {
    name: "Cam Cover (Non-Critical)",
    scores: { cost: 7, quality: 6, leadTime: 7, capacity: 8, risk: 6 },
    makeScores: { cost: 5, quality: 7, leadTime: 6, capacity: 5, risk: 7 },
  },
];

const CRITERIA = [
  { id: 'cost',     label: 'Cost Efficiency',    defaultW: 30 },
  { id: 'quality',  label: 'Quality Assurance',  defaultW: 25 },
  { id: 'leadTime', label: 'Lead Time Speed',    defaultW: 20 },
  { id: 'capacity', label: 'Capacity Flex',      defaultW: 15 },
  { id: 'risk',     label: 'Risk & IP Control',  defaultW: 10 },
];

export default function MakeBuyDecisionMatrix() {
  const defaultWeights = Object.fromEntries(CRITERIA.map(c => [c.id, c.defaultW]));
  const [weights, setWeights] = useState(defaultWeights);
  const [selectedComp, setSelectedComp] = useState(0);

  const total = Object.values(weights).reduce((a, b) => a + b, 0);

  const comp = COMPONENTS[selectedComp];

  const buyScore = CRITERIA.reduce((acc, c) => acc + (comp.scores[c.id] * (weights[c.id] / 100)), 0);
  const makeScore = CRITERIA.reduce((acc, c) => acc + (comp.makeScores[c.id] * (weights[c.id] / 100)), 0);

  const recommendation = makeScore >= buyScore ? 'MAKE (In-House)' : 'BUY (Outsource)';
  const recColor = makeScore >= buyScore ? '#F59E0B' : '#22c55e';
  const maxScore = 10;

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* Disclaimer */}
      <p className="text-[11px] italic text-gray-400 border-l-2 border-kh-accent pl-2.5 leading-relaxed">
        {DISCLAIMER}
      </p>

      {/* Component Selector Tabs */}
      <div className="flex flex-wrap gap-2.5">
        {COMPONENTS.map((c, i) => {
          const isSelected = selectedComp === i;
          return (
            <button
              key={i}
              onClick={() => setSelectedComp(i)}
              className={`flex-1 sm:flex-initial px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                isSelected
                  ? 'bg-kh-accent text-black shadow-sm'
                  : 'border border-kh-accent/20 text-gray-300 bg-transparent hover:border-kh-accent/60 hover:text-kh-accent'
              }`}
            >
              {c.name}
            </button>
          );
        })}
      </div>

      {/* 45% / 55% Side-by-Side Two-Column Grid on Desktop, Stack on Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch w-full">
        
        {/* Left: Weight Sliders (5 cols ≈ 42-45%) */}
        <div className="md:col-span-5 bg-[#121212] p-5 sm:p-6 rounded-lg flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xs uppercase tracking-widest text-gray-300 font-bold flex items-center gap-2">
                <Scale size={14} className="text-kh-accent" />
                Strategic Weighting
              </h4>
              <span className={`text-xs font-bold font-mono ${Math.abs(total - 100) > 1 ? 'text-red-400' : 'text-green-400'}`}>
                Sum: {total}% {Math.abs(total - 100) > 1 ? '(≠ 100%)' : '✓'}
              </span>
            </div>

            <div className="space-y-4">
              {CRITERIA.map(c => (
                <div key={c.id}>
                  <div className="flex justify-between text-xs font-semibold text-gray-300 mb-1.5">
                    <span>{c.label}</span>
                    <span className="text-kh-accent font-mono">{weights[c.id]}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={60}
                    step={5}
                    value={weights[c.id]}
                    onChange={(e) => setWeights({ ...weights, [c.id]: parseInt(e.target.value) })}
                    className="w-full accent-[#F59E0B]"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 text-[11px] text-gray-400 border-t border-white/[0.06]">
            Weights define strategic organizational priorities across operational parameters.
          </div>
        </div>

        {/* Right: Weighted Score & Decision Breakdown (7 cols ≈ 55-58%) */}
        <div className="md:col-span-7 bg-[#121212] p-5 sm:p-6 rounded-lg flex flex-col justify-between space-y-5">
          
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gray-300 font-bold mb-4">
              Weighted Evaluation Scores
            </h4>

            {/* Proportionally Scaled Score Bars */}
            <div className="space-y-4 mb-6">
              {/* Make Bar */}
              <div>
                <div className="flex justify-between text-xs font-bold text-gray-300 mb-1.5">
                  <span>Make (In-House)</span>
                  <span className="font-mono text-sm" style={{ color: '#F59E0B' }}>
                    {makeScore.toFixed(2)} <span className="text-gray-500 font-normal text-xs">/ 10</span>
                  </span>
                </div>
                <div className="h-3 bg-[#0a0a0a] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500 bg-[#F59E0B]"
                    style={{ width: `${(makeScore / maxScore) * 100}%` }}
                  />
                </div>
              </div>

              {/* Buy Bar */}
              <div>
                <div className="flex justify-between text-xs font-bold text-gray-300 mb-1.5">
                  <span>Buy (Outsource)</span>
                  <span className="font-mono text-sm" style={{ color: '#22c55e' }}>
                    {buyScore.toFixed(2)} <span className="text-gray-500 font-normal text-xs">/ 10</span>
                  </span>
                </div>
                <div className="h-3 bg-[#0a0a0a] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500 bg-[#22c55e]"
                    style={{ width: `${(buyScore / maxScore) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Clear Criteria Breakdown List */}
            <div className="space-y-1 pt-2 border-t border-white/[0.06]">
              <div className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-2">
                Comparative Factor Breakdown
              </div>
              {CRITERIA.map(c => {
                const makeVal = comp.makeScores[c.id];
                const buyVal = comp.scores[c.id];
                const diff = makeVal - buyVal;
                return (
                  <div key={c.id} className="flex justify-between items-center py-1.5 text-xs border-b border-white/[0.03]">
                    <span className="text-gray-300 font-medium">{c.label}</span>
                    <span className={`font-mono text-xs font-semibold ${
                      diff > 0 ? 'text-[#F59E0B]' : diff < 0 ? 'text-[#22c55e]' : 'text-gray-400'
                    }`}>
                      {diff > 0 ? `Make advantage (+${diff})` : diff < 0 ? `Buy advantage (+${Math.abs(diff)})` : 'Parity'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recommendation Box */}
          <div className="pt-3 border-t border-white/[0.06] text-center">
            <span className="block text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1">
              Final Strategic Recommendation
            </span>
            <span className="text-xl font-black tracking-tight" style={{ color: recColor }}>
              {recommendation}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
