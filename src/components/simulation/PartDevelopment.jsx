import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, Settings } from 'lucide-react';

const pipelineStages = [
  { id: 1, group: 'PPAP', title: 'Process Flow' },
  { id: 2, group: 'PPAP', title: 'PFMEA' },
  { id: 3, group: 'PPAP', title: 'Control Plan' },
  { id: 4, group: 'Testing', title: 'ISIR' },
  { id: 5, group: 'Testing', title: 'Pilot Lot' }
];

export default function PartDevelopment() {
  const [progress, setProgress] = useState(2);

  return (
    <div className="flex flex-col md:flex-row gap-6 animate-in fade-in h-full">
      {/* Left: Interactive Progress Pipeline */}
      <div className="flex-1 bg-[#111] border border-kh-border p-6 rounded-lg flex flex-col justify-center">
        <h4 className="text-[10px] uppercase tracking-widest text-gray-400 mb-8 font-semibold">Development Pipeline</h4>
        
        <div className="flex justify-between items-center relative mb-4">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-kh-black -translate-y-1/2 z-0 rounded-full" />
          <div 
            className="absolute top-1/2 left-0 h-1 bg-kh-accent -translate-y-1/2 z-0 transition-all duration-700 ease-out"
            style={{ width: `${((progress - 1) / (pipelineStages.length - 1)) * 100}%` }}
          />
          
          {pipelineStages.map((stage, idx) => (
            <button
              key={stage.id}
              onClick={() => setProgress(stage.id)}
              className={`relative z-10 w-8 h-8 rounded-full border-[3px] flex items-center justify-center transition-all duration-300 ${
                progress >= stage.id 
                  ? 'bg-kh-accent border-kh-black text-kh-black shadow-[0_0_10px_rgba(78,168,222,0.5)]' 
                  : 'bg-[#1a1a1a] border-[#222] text-gray-500 hover:border-kh-accent/50'
              }`}
            >
              {progress > stage.id ? <CheckCircle2 size={14} /> : <span className="font-mono text-[10px] font-bold">{stage.id}</span>}
              <span className={`absolute -bottom-6 w-20 text-center text-[9px] font-bold uppercase tracking-wider ${progress >= stage.id ? 'text-kh-accent' : 'text-gray-600'}`}>
                {stage.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Right: Stage Detail Panel */}
      <div className="md:w-72 bg-[#0a0a0a] border border-kh-border p-6 rounded-lg flex flex-col justify-center relative overflow-hidden group">
        <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-kh-accent/5 rounded-full blur-2xl group-hover:bg-kh-accent/10 transition-colors duration-500"></div>
        
        <div className="relative z-10">
          <span className="inline-block px-3 py-1 bg-kh-accent/10 border border-kh-accent/20 text-kh-accent text-[9px] uppercase tracking-widest font-mono rounded-full mb-4">
            Phase: {pipelineStages[progress - 1].group}
          </span>
          <h3 className="text-2xl font-black text-kh-white mb-2">{pipelineStages[progress - 1].title}</h3>
          
          <div className="mt-6 flex flex-col gap-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center gap-3 text-xs text-gray-400">
                <div className={`w-1.5 h-1.5 rounded-full ${i === 1 ? 'bg-[#38b000]' : i === 2 && progress > 2 ? 'bg-[#38b000]' : 'bg-kh-border'}`}></div>
                <div className={`h-2 bg-kh-border/30 rounded w-full overflow-hidden`}>
                  <div className={`h-full ${i === 1 ? 'w-full bg-[#38b000]' : i === 2 && progress > 2 ? 'w-full bg-[#38b000]' : i === 2 ? 'w-1/2 bg-kh-accent animate-pulse' : 'w-0'}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
