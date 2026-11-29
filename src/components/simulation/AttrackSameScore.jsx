import React from 'react';
import { Users } from 'lucide-react';

const DISCLAIMER = "Sample/illustrative data — not real user data";

// Two fictional students — same final score, opposite behavioral profiles
const STUDENTS = [
  {
    name: "Student A",
    label: "Confident & Systematic",
    score: 72,
    color: '#F59E0B',
    metrics: [
      { label: 'Avg. Time / Question',     value: '38s',   bar: 0.55 },
      { label: 'High-Confidence Answers',  value: '85%',   bar: 0.85 },
      { label: 'Confident + Correct Rate', value: '80%',   bar: 0.80 },
      { label: 'Random Guess Rate',        value: '8%',    bar: 0.08 },
      { label: 'Revisit & Verify Rate',    value: '10%',   bar: 0.10 },
      { label: 'Disengagement Drops',      value: '0',     bar: 0.0  },
    ],
    verdict: 'High concept mastery. Diagnostic shows deliberate, repeatable performance across mock sessions.',
    verdictColor: '#22c55e',
  },
  {
    name: "Student B",
    label: "High Guess Probability",
    score: 72,
    color: '#38bdf8',
    metrics: [
      { label: 'Avg. Time / Question',     value: '9s',    bar: 0.13 },
      { label: 'High-Confidence Answers',  value: '90%',   bar: 0.90 },
      { label: 'Confident + Correct Rate', value: '40%',   bar: 0.40 },
      { label: 'Random Guess Rate',        value: '65%',   bar: 0.65 },
      { label: 'Revisit & Verify Rate',    value: '5%',    bar: 0.05 },
      { label: 'Disengagement Drops',      value: '4',     bar: 0.80 },
    ],
    verdict: 'Elevated guess reliance masked by lucky hits. Vulnerable to severe score collapse under exam pressure.',
    verdictColor: '#ef4444',
  },
];

export default function AttrackSameScore() {
  return (
    <div className="flex flex-col gap-5">
      {/* Disclaimer */}
      <p className="text-[11px] italic text-gray-400 border-l-2 border-kh-accent pl-2.5 leading-relaxed">
        {DISCLAIMER}
      </p>

      {/* Core Thesis Banner */}
      <div className="text-center py-4 px-5 bg-[#121212] rounded-lg">
        <div className="text-xs uppercase tracking-widest text-gray-400 mb-1 font-bold">
          Identical Final Test Score
        </div>
        <div className="text-4xl font-black text-white font-serif tracking-tight">72 / 100</div>
        <div className="text-xs text-kh-accent mt-1.5 flex items-center justify-center gap-2 font-medium">
          <Users size={13} />
          Two students. Identical final mark. Completely opposite behavioral realities.
        </div>
      </div>

      {/* Side-by-side Equal-Height Comparison */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
        {STUDENTS.map((s) => (
          <div
            key={s.name}
            className="bg-[#121212] rounded-lg p-5 sm:p-6 flex flex-col justify-between space-y-4"
          >
            {/* Header */}
            <div>
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/[0.06]">
                <div>
                  <div className="font-bold text-white text-base font-serif">{s.name}</div>
                  <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: s.color }}>
                    {s.label}
                  </div>
                </div>
                <div
                  className="text-3xl font-black font-mono"
                  style={{ color: s.color }}
                >
                  {s.score}
                </div>
              </div>

              {/* Metrics */}
              <div className="space-y-3 pt-4">
                {s.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span className="text-gray-300">{m.label}</span>
                      <span className="text-white font-mono font-semibold">{m.value}</span>
                    </div>
                    <div className="h-1.5 bg-[#0a0a0a] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${m.bar * 100}%`,
                          backgroundColor: s.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Verdict */}
            <div
              className="text-xs leading-relaxed p-3 rounded"
              style={{
                color: s.verdictColor,
                backgroundColor: s.verdictColor === '#22c55e' ? 'rgba(34,197,94,0.08)' : 'rgba(239,68,68,0.08)',
              }}
            >
              <strong className="block mb-0.5 uppercase tracking-wider text-[10px]">Attrack Diagnostic:</strong>
              {s.verdict}
            </div>
          </div>
        ))}
      </div>

      {/* Attrack Tagline Footer */}
      <div className="text-center text-xs text-gray-400 italic pt-2">
        Attrack surfaces how the score was built — raw numerical scores hide the true diagnostic story.
      </div>
    </div>
  );
}
