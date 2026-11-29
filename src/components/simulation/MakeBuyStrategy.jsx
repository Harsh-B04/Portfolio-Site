import React, { useState } from 'react';
import { Settings2, ArrowRightLeft } from 'lucide-react';

const factors = [
  { id: 'cost', label: 'Production Cost', inHouse: 8, outsource: 6 },
  { id: 'quality', label: 'Quality Control', inHouse: 9, outsource: 7 },
  { id: 'ip', label: 'IP Protection', inHouse: 10, outsource: 4 },
  { id: 'capacity', label: 'Capacity Flex', inHouse: 5, outsource: 9 }
];

export default function MakeBuyStrategy() {
  const [weights, setWeights] = useState({ cost: 30, quality: 30, ip: 20, capacity: 20 });
  const [analyzing, setAnalyzing] = useState(false);
  
  const calculateScore = (type) => {
    return factors.reduce((acc, f) => acc + (f[type] * (weights[f.id] / 100)), 0).toFixed(1);
  };
  
  const inHouseScore = calculateScore('inHouse');
  const outsourceScore = calculateScore('outsource');
  const recommendation = inHouseScore >= outsourceScore ? 'Make (In-House)' : 'Buy (Outsource)';

  return (
    <div className="flex flex-col md:flex-row gap-6 animate-in fade-in h-full">
      {/* Left: Interactive Matrix */}
      <div className="flex-1 bg-[#111] border border-kh-border p-6 rounded-lg flex flex-col justify-center">
        <h4 className="text-[10px] uppercase tracking-widest text-gray-400 mb-6 font-semibold flex items-center justify-between">
          <span>Decision Matrix Weights</span>
          <Settings2 size={14}/>
        </h4>
        
        <div className="space-y-4 mb-6">
          {factors.map(f => (
            <div key={f.id}>
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                <span>{f.label}</span>
                <span className="text-kh-accent">{weights[f.id]}%</span>
              </div>
              <input 
                type="range" min="0" max="100" 
                value={weights[f.id]} 
                onChange={(e) => {
                  setAnalyzing(true);
                  setWeights({...weights, [f.id]: parseInt(e.target.value)});
                  setTimeout(() => setAnalyzing(false), 300);
                }}
                className="w-full accent-kh-accent"
              />
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 bg-kh-black/50 border border-kh-border/50 rounded text-gray-400 text-[10px] leading-relaxed">
          <strong className="text-kh-white block mb-1">How it works:</strong>
          Each strategy (In-House vs Outsource) has base scores out of 10 for Cost, Quality, IP, and Capacity. The engine multiplies these base scores by your customized percentage weights to compute the final optimal strategy score.
        </div>
      </div>

      {/* Right: Results Dashboard */}
      <div className="md:w-64 bg-[#0a0a0a] border border-kh-border p-6 rounded-lg flex flex-col justify-center relative overflow-hidden">
        <div className={`transition-opacity duration-300 ${analyzing ? 'opacity-30' : 'opacity-100'}`}>
          <div className="flex items-center gap-2 mb-8 border-b border-kh-border/50 pb-4">
            <ArrowRightLeft className="text-kh-accent" size={16}/>
            <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Analysis Engine</span>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-1 font-semibold uppercase tracking-wider">
                <span>In-House</span>
                <span className={recommendation === 'Make (In-House)' ? 'text-kh-accent' : 'text-gray-500'}>{inHouseScore}</span>
              </div>
              <div className="h-1.5 bg-kh-black rounded-full overflow-hidden">
                <div className={`h-full ${recommendation === 'Make (In-House)' ? 'bg-kh-accent' : 'bg-gray-600'}`} style={{ width: `${(inHouseScore/10)*100}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-1 font-semibold uppercase tracking-wider">
                <span>Outsource</span>
                <span className={recommendation === 'Buy (Outsource)' ? 'text-[#38b000]' : 'text-gray-500'}>{outsourceScore}</span>
              </div>
              <div className="h-1.5 bg-kh-black rounded-full overflow-hidden">
                <div className={`h-full ${recommendation === 'Buy (Outsource)' ? 'bg-[#38b000]' : 'bg-gray-600'}`} style={{ width: `${(outsourceScore/10)*100}%` }} />
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-kh-border/50 text-center">
            <span className="block text-[9px] uppercase tracking-[0.2em] text-gray-500 mb-1">Recommendation</span>
            <span className={`text-xl font-black ${recommendation === 'Make (In-House)' ? 'text-kh-accent' : 'text-[#38b000]'}`}>
              {recommendation}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
