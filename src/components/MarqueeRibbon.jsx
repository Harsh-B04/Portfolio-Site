import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function MarqueeRibbon() {
  const { ribbon } = portfolioData;

  return (
    <div className="bg-jet-950 border-y border-white/[0.06] overflow-hidden py-3.5 select-none">
      <div className="flex w-max animate-marquee">
        {[...Array(2)].map((_, loopIdx) => (
          <div key={loopIdx} className="flex items-center gap-8 pr-8">
            {ribbon.map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-8 font-mono text-xs text-steel-400 whitespace-nowrap tracking-[0.12em] uppercase"
              >
                {item}
                {/* Mission orange divider */}
                <span className="text-mission opacity-60 text-[8px]">◆</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
