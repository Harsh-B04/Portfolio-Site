import React, { useState } from 'react';
import { Activity, Scale, TrendingDown } from 'lucide-react';
import OEECalculator from './OEECalculator';
import MakeBuyDecisionMatrix from './MakeBuyDecisionMatrix';
import CapacityBreakevenChart from './CapacityBreakevenChart';

const tabs = [
  { id: 'oee',       label: 'OEE Calculator',         icon: <Activity size={14} /> },
  { id: 'makebuy',   label: 'Make-vs-Buy Matrix',      icon: <Scale size={14} /> },
  { id: 'breakeven', label: 'Capacity Breakeven',      icon: <TrendingDown size={14} /> },
];

export default function SimulationDashboard() {
  const [activeTab, setActiveTab] = useState('oee');

  return (
    <div className="mt-6 bg-[#0a0a0a] border border-kh-accent/20 rounded-lg overflow-hidden">
      {/* Unified Tab Navigation */}
      <div className="bg-[#111] p-1.5 flex flex-wrap sm:flex-nowrap gap-1.5 border-b border-kh-accent/10">
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                isActive
                  ? 'bg-kh-accent text-black shadow-sm'
                  : 'bg-transparent text-gray-400 hover:text-kh-accent hover:bg-white/[0.04]'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content Area without excessive nested border boxes */}
      <div className="p-5 sm:p-7 bg-[#0a0a0a]">
        {activeTab === 'oee'       && <OEECalculator />}
        {activeTab === 'makebuy'   && <MakeBuyDecisionMatrix />}
        {activeTab === 'breakeven' && <CapacityBreakevenChart />}
      </div>
    </div>
  );
}
