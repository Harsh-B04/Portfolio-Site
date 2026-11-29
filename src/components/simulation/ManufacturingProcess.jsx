import React, { useState } from 'react';
import { Settings, CheckCircle2, ChevronRight } from 'lucide-react';

const stages = [
  { id: 1, title: 'Shell Moulding' },
  { id: 2, title: 'Mold Prep & Casting' },
  { id: 3, title: 'Powder Coating' },
  { id: 4, title: 'Turning' },
  { id: 5, title: 'VMC Machining' },
  { id: 6, title: 'Fine Boring' },
  { id: 7, title: 'Honing' },
  { id: 8, title: 'Final Wash' },
];

export default function ManufacturingProcess() {
  const [activeStage, setActiveStage] = useState(1);

  return (
    <div className="flex flex-col md:flex-row gap-6 animate-in fade-in">
      {/* Left: UI Visualization (replaces image) */}
      <div className="flex-1 bg-[#111] border border-kh-border rounded-lg p-6 flex flex-col justify-center items-center relative overflow-hidden min-h-[250px]">
        {/* Animated Background SVG pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        {/* Central Graphic */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-24 h-24 rounded-full border-4 border-kh-border flex items-center justify-center bg-kh-black mb-4 relative shadow-[0_0_30px_rgba(78,168,222,0.1)] transition-transform duration-500 scale-110">
            <Settings size={40} className="text-kh-accent animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-0 rounded-full border-t-4 border-kh-accent animate-[spin_3s_linear_infinite]" />
          </div>
          <span className="px-3 py-1 bg-kh-accent/10 border border-kh-accent/30 text-kh-accent text-[10px] uppercase tracking-widest font-mono rounded-full">
            Stage 0{activeStage} / 08
          </span>
          <h3 className="text-xl font-bold text-kh-white mt-3 text-center">{stages[activeStage - 1].title}</h3>
        </div>
      </div>

      {/* Right: Progress List */}
      <div className="md:w-64 flex flex-col gap-2">
        <h4 className="text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-semibold">Assembly Line</h4>
        {stages.map((stage) => (
          <button
            key={stage.id}
            onClick={() => setActiveStage(stage.id)}
            className={`flex items-center justify-between px-4 py-2 rounded text-sm transition-colors text-left ${
              activeStage === stage.id 
                ? 'bg-kh-accent text-kh-black font-bold' 
                : activeStage > stage.id
                  ? 'bg-[#111] text-gray-400 border border-kh-border/50 hover:bg-[#1a1a1a]'
                  : 'text-gray-600 hover:text-gray-400'
            }`}
          >
            <span className="flex items-center gap-2">
              <span className="font-mono text-xs opacity-60">0{stage.id}</span>
              {stage.title}
            </span>
            {activeStage > stage.id ? <CheckCircle2 size={14} /> : activeStage === stage.id ? <ChevronRight size={14} /> : null}
          </button>
        ))}
      </div>
    </div>
  );
}
