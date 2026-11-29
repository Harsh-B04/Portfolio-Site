import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Zap } from 'lucide-react';

export default function LoadBalancing() {
  const [demand, setDemand] = useState(60);
  const [capacity, setCapacity] = useState(80);
  
  const isOverloaded = demand > capacity;
  const [isBalanced, setIsBalanced] = useState(false);

  const handleDemandChange = (e) => {
    setDemand(parseInt(e.target.value));
    setIsBalanced(false);
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 animate-in fade-in">
      {/* Left: Controls */}
      <div className="flex-1 bg-[#111] border border-kh-border p-6 rounded-lg flex flex-col justify-center">
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4 flex justify-between">
          <span>Demand Forecasting</span>
          <span className={isOverloaded ? 'text-[#ef233c]' : 'text-kh-white'}>{demand}%</span>
        </label>
        <input 
          type="range" 
          min="10" 
          max="150" 
          value={demand} 
          onChange={handleDemandChange}
          className="w-full accent-kh-accent mb-6"
        />
        
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4 flex justify-between">
          <span>In-House Capacity</span>
          <span className="text-kh-white">{capacity}%</span>
        </label>
        <input 
          type="range" 
          min="10" 
          max="100" 
          value={capacity} 
          onChange={(e) => {
            setCapacity(parseInt(e.target.value));
            setIsBalanced(false);
          }}
          className="w-full accent-[#38b000] mb-6"
        />

        <button 
          onClick={() => setIsBalanced(true)}
          disabled={!isOverloaded || isBalanced}
          className={`py-2 px-4 rounded font-bold uppercase tracking-wider text-xs transition-colors ${
            isOverloaded && !isBalanced 
              ? 'bg-kh-accent text-black hover:bg-white' 
              : 'bg-kh-border text-gray-500 cursor-not-allowed'
          }`}
        >
          {isBalanced ? 'Load Optimized' : 'Execute Optimization'}
        </button>
      </div>

      {/* Right: Visualizer (Compact UI) */}
      <div className="md:w-[350px] bg-[#0a0a0a] border border-kh-border p-6 rounded-lg flex flex-col justify-center relative">
        <div className="flex justify-between items-center mb-6 border-b border-kh-border/50 pb-4">
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">Network Status</span>
          {isBalanced ? (
            <span className="text-[#38b000] flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider"><CheckCircle2 size={12}/> Optimized</span>
          ) : isOverloaded ? (
            <span className="text-[#ef233c] flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider animate-pulse"><AlertTriangle size={12}/> Overload Risk</span>
          ) : (
            <span className="text-gray-400 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider"><Zap size={12}/> Optimal</span>
          )}
        </div>

        {/* Plant Load Bar */}
        <div className="w-full mb-6">
          <div className="flex justify-between text-[10px] text-gray-400 mb-2 uppercase tracking-wider font-semibold">
            <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-kh-accent"></div> In-House Plant</span>
            <span>{isBalanced ? capacity : Math.min(demand, 150)}%</span>
          </div>
          <div className="h-2 bg-kh-black rounded-full overflow-hidden border border-kh-border">
            <div 
              className={`h-full transition-all duration-500 ${isBalanced ? 'bg-kh-accent' : isOverloaded ? 'bg-[#ef233c]' : 'bg-kh-accent'}`}
              style={{ width: `${Math.min(isBalanced ? capacity : demand, 100)}%` }}
            />
          </div>
        </div>

        {/* Supplier Load Bar */}
        <div className={`w-full transition-opacity duration-500 ${isBalanced ? 'opacity-100' : 'opacity-30'}`}>
          <div className="flex justify-between text-[10px] text-gray-400 mb-2 uppercase tracking-wider font-semibold">
            <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#38b000]"></div> Offload Supplier</span>
            <span>{isBalanced ? demand - capacity : 0}%</span>
          </div>
          <div className="h-2 bg-kh-black rounded-full overflow-hidden border border-kh-border">
            <div 
              className="h-full bg-[#38b000] transition-all duration-500 delay-200"
              style={{ width: `${isBalanced ? Math.min(demand - capacity, 100) : 0}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
