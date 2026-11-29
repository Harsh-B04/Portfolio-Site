import React, { useState } from 'react';
import { Clock, Zap, AlertTriangle } from 'lucide-react';

const DISCLAIMER = "Sample/illustrative data — not real user data";

// Mock test data: 20 questions with verified static data
const QUESTIONS = [
  { q: 'Q1',  time: 12, confident: true,  correct: true,  revisits: 0 },
  { q: 'Q2',  time: 45, confident: false, correct: false, revisits: 2 },
  { q: 'Q3',  time: 8,  confident: true,  correct: true,  revisits: 0 },
  { q: 'Q4',  time: 90, confident: false, correct: true,  revisits: 3 },
  { q: 'Q5',  time: 5,  confident: true,  correct: false, revisits: 0 },
  { q: 'Q6',  time: 30, confident: false, correct: false, revisits: 1 },
  { q: 'Q7',  time: 15, confident: true,  correct: true,  revisits: 0 },
  { q: 'Q8',  time: 10, confident: true,  correct: true,  revisits: 0 },
  { q: 'Q9',  time: 70, confident: false, correct: false, revisits: 4 },
  { q: 'Q10', time: 8,  confident: true,  correct: false, revisits: 0 },
  { q: 'Q11', time: 5,  confident: true,  correct: true,  revisits: 0 },
  { q: 'Q12', time: 5,  confident: true,  correct: true,  revisits: 0 },
  { q: 'Q13', time: 4,  confident: true,  correct: false, revisits: 0 },
  { q: 'Q14', time: 3,  confident: true,  correct: false, revisits: 0 },
  { q: 'Q15', time: 3,  confident: true,  correct: false, revisits: 0 },
  { q: 'Q16', time: 20, confident: false, correct: true,  revisits: 1 },
  { q: 'Q17', time: 25, confident: false, correct: false, revisits: 2 },
  { q: 'Q18', time: 12, confident: true,  correct: true,  revisits: 0 },
  { q: 'Q19', time: 8,  confident: true,  correct: true,  revisits: 0 },
  { q: 'Q20', time: 35, confident: false, correct: true,  revisits: 2 },
];

export default function AttrackTestTimeline() {
  const [selectedQ, setSelectedQ] = useState(null);
  const [activeView, setActiveView] = useState('timeline'); // 'timeline' | 'scatter'

  const maxTime = 100; // Fixed scale up to 100s
  const disengagementStart = 12; // Q12-Q15 flagged

  // SVG dimensions for timeline bar chart
  const svgWidth = 600;
  const svgHeight = 180;
  const padLeft = 40;
  const padRight = 15;
  const padTop = 30;
  const padBottom = 25;

  const chartW = svgWidth - padLeft - padRight;
  const chartH = svgHeight - padTop - padBottom;
  const slotW = chartW / QUESTIONS.length;
  const barW = Math.max(8, slotW * 0.7);

  return (
    <div className="flex flex-col gap-4 w-full">
      <p className="text-[11px] italic text-gray-400 border-l-2 border-kh-accent pl-2.5 leading-relaxed">
        {DISCLAIMER}
      </p>

      {/* Unified Sub-tab switcher */}
      <div className="flex flex-wrap gap-2.5">
        {[
          { id: 'timeline', label: 'Time Per Question' },
          { id: 'scatter',  label: 'Confidence vs Correctness' },
        ].map(v => {
          const isActive = activeView === v.id;
          return (
            <button
              key={v.id}
              onClick={() => setActiveView(v.id)}
              className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                isActive
                  ? 'bg-kh-accent text-black shadow-sm'
                  : 'border border-kh-accent/20 text-gray-300 bg-transparent hover:border-kh-accent/60 hover:text-kh-accent'
              }`}
            >
              {v.label}
            </button>
          );
        })}
      </div>

      {activeView === 'timeline' && (
        <div className="bg-[#121212] p-5 sm:p-6 rounded-lg space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs uppercase tracking-widest text-gray-300 font-bold flex items-center gap-2">
              <Clock size={14} className="text-kh-accent" />
              Per-Question Response Time (seconds)
            </h4>
            <span className="text-[11px] text-gray-400 font-mono">Hover any bar for diagnosis</span>
          </div>

          {/* Guaranteed SVG-rendered Timeline Bar Chart */}
          <div className="w-full overflow-hidden">
            <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-auto">
              {/* Horizontal Reference Gridlines */}
              {[0, 30, 60, 90].map(val => {
                const y = padTop + chartH - (val / maxTime) * chartH;
                return (
                  <g key={val}>
                    <line
                      x1={padLeft}
                      y1={y}
                      x2={svgWidth - padRight}
                      y2={y}
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="1"
                    />
                    <text
                      x={padLeft - 6}
                      y={y + 3}
                      fill="rgba(255,255,255,0.4)"
                      fontSize="9"
                      textAnchor="end"
                      fontFamily="monospace"
                    >
                      {val}s
                    </text>
                  </g>
                );
              })}

              {/* Baseline */}
              <line
                x1={padLeft}
                y1={padTop + chartH}
                x2={svgWidth - padRight}
                y2={padTop + chartH}
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="1"
              />

              {/* Bars */}
              {QUESTIONS.map((q, i) => {
                const isDisengaged = i >= disengagementStart && i <= 14;
                const color = isDisengaged ? '#ef4444' : q.correct ? '#F59E0B' : '#6b7280';
                const bH = (q.time / maxTime) * chartH;
                const x = padLeft + (i * slotW) + (slotW - barW) / 2;
                const y = padTop + chartH - bH;
                const isSelected = selectedQ === i;

                return (
                  <g
                    key={i}
                    className="cursor-pointer"
                    onMouseEnter={() => setSelectedQ(i)}
                    onMouseLeave={() => setSelectedQ(null)}
                  >
                    {/* Interactive hit area */}
                    <rect
                      x={padLeft + (i * slotW)}
                      y={padTop}
                      width={slotW}
                      height={chartH}
                      fill="transparent"
                    />

                    {/* Bar */}
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={bH}
                      rx="2"
                      fill={color}
                      opacity={isSelected ? 1 : 0.85}
                      stroke={isSelected ? '#ffffff' : 'none'}
                      strokeWidth={isSelected ? 1.5 : 0}
                    />

                    {/* Disengagement Flag Header */}
                    {i === disengagementStart && (
                      <g>
                        <line
                          x1={x + barW / 2}
                          y1={padTop - 8}
                          x2={x + barW / 2 + 50}
                          y2={padTop - 8}
                          stroke="#ef4444"
                          strokeWidth="1.5"
                        />
                        <text
                          x={x + barW / 2 + 5}
                          y={padTop - 12}
                          fill="#ef4444"
                          fontSize="8.5"
                          fontWeight="bold"
                          fontFamily="sans-serif"
                        >
                          ⚡ Disengagement Zone
                        </text>
                      </g>
                    )}

                    {/* Question Labels on X Axis */}
                    {(i % 2 === 0 || i === QUESTIONS.length - 1) && (
                      <text
                        x={x + barW / 2}
                        y={padTop + chartH + 14}
                        fill={isSelected ? '#F59E0B' : 'rgba(255,255,255,0.45)'}
                        fontSize="8.5"
                        textAnchor="middle"
                        fontFamily="monospace"
                        fontWeight={isSelected ? 'bold' : 'normal'}
                      >
                        {q.q}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 pt-2 text-xs text-gray-300 border-t border-white/[0.04]">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm inline-block bg-[#F59E0B]" /> Correct Answer
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm inline-block bg-gray-500" /> Incorrect Answer
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm inline-block bg-red-500" /> ⚡ Disengagement Zone
            </span>
          </div>

          {/* Diagnosis Panel */}
          {selectedQ !== null ? (
            <div className="p-4 bg-[#0a0a0a] rounded text-xs space-y-1 border-l-2 border-kh-accent animate-in fade-in duration-150">
              <div className="font-bold text-white text-sm">{QUESTIONS[selectedQ].q} Metric Detail</div>
              <div className="text-gray-300">Time Spent: <span className="text-white font-mono font-bold">{QUESTIONS[selectedQ].time}s</span></div>
              <div className="text-gray-300">Confidence: <span className={QUESTIONS[selectedQ].confident ? 'text-kh-accent font-semibold' : 'text-gray-300'}>{QUESTIONS[selectedQ].confident ? 'High (Confident)' : 'Low (Uncertain)'}</span></div>
              <div className="text-gray-300">Correctness: <span className={QUESTIONS[selectedQ].correct ? 'text-green-400 font-semibold' : 'text-red-400 font-semibold'}>{QUESTIONS[selectedQ].correct ? 'Correct' : 'Incorrect'}</span></div>
              <div className="text-gray-300">Answer Revisits: <span className="text-white font-mono">{QUESTIONS[selectedQ].revisits}</span></div>
              {QUESTIONS[selectedQ].confident && !QUESTIONS[selectedQ].correct && (
                <div className="text-yellow-400 font-bold pt-1">⚠ Diagnostic: High Confidence / Low Accuracy Error</div>
              )}
              {selectedQ >= disengagementStart && selectedQ <= 14 && (
                <div className="text-red-400 font-bold pt-1">⚡ Diagnostic: Rapid disengagement guessing pattern identified</div>
              )}
            </div>
          ) : (
            <div className="p-3 bg-[#0a0a0a] rounded text-xs text-gray-400 italic">
              Hover over any question bar above to reveal per-question test-taking behavioral metrics.
            </div>
          )}
        </div>
      )}

      {activeView === 'scatter' && (
        <div className="bg-[#121212] p-5 sm:p-6 rounded-lg space-y-4">
          <div className="text-xs uppercase tracking-widest text-gray-300 font-bold flex items-center gap-2">
            <Zap size={14} className="text-kh-accent" />
            Confidence vs. Correctness Behavioral Quadrants
          </div>

          <div className="relative h-48 w-full">
            <svg viewBox="0 0 300 160" className="w-full h-full">
              {/* Quadrant backgrounds */}
              <rect x="0"   y="0"   width="150" height="80" fill="rgba(239,68,68,0.06)" />
              <rect x="150" y="0"   width="150" height="80" fill="rgba(245,158,11,0.06)" />
              <rect x="0"   y="80"  width="150" height="80" fill="rgba(107,114,128,0.06)" />
              <rect x="150" y="80"  width="150" height="80" fill="rgba(34,197,94,0.08)" />

              {/* Quadrant labels */}
              <text x="75"  y="14" textAnchor="middle" fill="rgba(239,68,68,0.7)" fontSize="8" fontWeight="bold">Uncertain & Wrong</text>
              <text x="225" y="14" textAnchor="middle" fill="rgba(245,158,11,0.9)" fontSize="8" fontWeight="bold">Confident & Wrong ⚠</text>
              <text x="75"  y="150" textAnchor="middle" fill="rgba(156,163,175,0.7)" fontSize="8" fontWeight="bold">Lucky Guess / Hesitant</text>
              <text x="225" y="150" textAnchor="middle" fill="rgba(34,197,94,0.9)" fontSize="8" fontWeight="bold">Confident & Correct ✓</text>

              {/* Grid center lines */}
              <line x1="150" y1="0" x2="150" y2="160" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="0" y1="80" x2="300" y2="80" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="3,3" />

              {/* Data points */}
              {QUESTIONS.map((q, i) => {
                const cx = q.confident ? 220 + (Math.sin(i * 17) * 40) : 70 + (Math.sin(i * 13) * 40);
                const cy = q.correct   ? 120 + (Math.cos(i * 11) * 25) : 40 + (Math.cos(i * 7)  * 25);
                const isDisengaged = i >= disengagementStart && i <= 14;
                const fill = isDisengaged ? '#ef4444' : q.confident && q.correct ? '#22c55e' : q.confident && !q.correct ? '#F59E0B' : '#9ca3af';
                return (
                  <circle
                    key={i}
                    cx={Math.max(10, Math.min(290, cx))}
                    cy={Math.max(10, Math.min(150, cy))}
                    r="5.5"
                    fill={fill}
                    fillOpacity="0.85"
                  >
                    <title>{q.q}: {q.confident ? 'Confident' : 'Uncertain'}, {q.correct ? 'Correct' : 'Wrong'}</title>
                  </circle>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-gray-300 pt-2 border-t border-white/[0.04]">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block bg-green-500" /> Confident + Correct</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block bg-[#F59E0B]" /> Confident + Wrong</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block bg-red-500" /> Disengaged Attempt</span>
          </div>
        </div>
      )}
    </div>
  );
}
