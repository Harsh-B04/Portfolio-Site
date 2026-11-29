import React, { useState } from 'react';
import { BrainCircuit, Clock, Target } from 'lucide-react';

export default function AttrackSimulation() {
  const [timeSpent, setTimeSpent] = useState(45); // seconds
  const [revisits, setRevisits] = useState(1);
  
  // Fake algorithm to determine guess probability
  const guessProbability = Math.max(0, Math.min(100, 100 - (timeSpent * 0.8) + (revisits * 15)));
  
  let behaviorProfile = "Calculated Attempt";
  let color = "text-[#38b000]";
  if (guessProbability > 70) {
    behaviorProfile = "High Guess Probability";
    color = "text-[#ef233c]";
  } else if (guessProbability > 40) {
    behaviorProfile = "Uncertain / Reviewing";
    color = "text-[#ffd166]";
  }

  return (
    <div className="mt-8 border-t border-kh-border pt-6">
      <div className="mb-4 flex items-center justify-between">
        <h4 className="font-sans font-bold text-lg text-kh-white flex items-center gap-2">
          <BrainCircuit size={18} className="text-kh-accent" />
          Behavioral Analytics Engine
        </h4>
        <span className="mono-tag !bg-kh-accent/10 !text-kh-accent border-kh-accent/30">Live Model</span>
      </div>
      <p className="text-sm text-gray-400 mb-6">
        Simulate how Attrack's algorithm processes raw test-taking data to identify guessing patterns.
      </p>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 bg-[#111] p-5 rounded border border-kh-border">
          <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4 flex justify-between">
            <span className="flex items-center gap-1"><Clock size={12} /> Time per Question</span>
            <span className="text-kh-white">{timeSpent}s</span>
          </label>
          <input 
            type="range" min="5" max="120" value={timeSpent} 
            onChange={(e) => setTimeSpent(parseInt(e.target.value))}
            className="w-full accent-kh-accent mb-6"
          />

          <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4 flex justify-between">
            <span className="flex items-center gap-1"><Target size={12} /> Answer Revisits</span>
            <span className="text-kh-white">{revisits}</span>
          </label>
          <input 
            type="range" min="0" max="5" value={revisits} 
            onChange={(e) => setRevisits(parseInt(e.target.value))}
            className="w-full accent-kh-accent"
          />
        </div>

        <div className="md:w-64 bg-[#0a0a0a] p-5 rounded border border-kh-border flex flex-col justify-center relative overflow-hidden">
          <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-semibold">Diagnosis</div>
          <div className={`text-lg font-bold mb-4 ${color}`}>{behaviorProfile}</div>
          
          <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-1 font-semibold">Guess Probability</div>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-black text-kh-white">{guessProbability.toFixed(0)}%</span>
          </div>
          
          <div className="h-1.5 bg-kh-black rounded-full overflow-hidden mt-4 border border-kh-border/50">
            <div className={`h-full transition-all duration-300 ${color.replace('text-', 'bg-')}`} style={{ width: `${guessProbability}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
