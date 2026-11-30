import { useState } from 'react';
import { breakEven, formatIN, IN_HOUSE_PER_PART, OUTSOURCE_PER_PART } from '../../lib/calc.ts';
import { Slider, Label, BigNumber, ToolGrid, Inputs, Readout } from '../ui/index.jsx';

const MAX_VOL = 20000, YMAX = 16e6; // chart scale: 20k parts, ₹160 L
const X = (v) => 40 + (v / MAX_VOL) * 540;
const Y = (c) => 230 - (c / YMAX) * 210;
const AXIS = { fill: '#828C9F', fontSize: 13, fontFamily: 'JetBrains Mono, monospace' };

export default function BreakEvenTool() {
  const [tooling, setTooling] = useState(18);
  const [vol, setVol] = useState(6000);
  const b = breakEven(tooling, vol);
  const bx = X(Math.min(b.breakEvenVolume, MAX_VOL)), vx = X(vol);
  return (
    <div className="flex flex-col gap-8">
    <ToolGrid>
      <Inputs>
        <Slider id="be-tooling" label="In-house tooling investment" value={tooling} display={`₹${tooling} L`} min={4} max={40} step={1} onChange={setTooling} />
        <Slider id="be-vol" label="Annual volume" value={vol} display={`${formatIN(vol)} parts`} min={500} max={20000} step={250} onChange={setVol} />
        <Label>Example: ₹{IN_HOUSE_PER_PART} / part in-house · ₹{OUTSOURCE_PER_PART} / part outsourced</Label>
      </Inputs>
      <Readout aria-live="polite">
          <Label>Break-even volume</Label>
          <BigNumber className="mt-2 text-accent">{formatIN(b.breakEvenVolume)}<span className="ml-2 text-2xl text-muted">parts / year</span></BigNumber>
          <p className="mt-6 border-t border-line pt-5 text-sm text-muted">
            At {formatIN(vol)} parts: <span className="text-fg">{b.cheaper}</span> saves <span className="font-mono font-semibold text-fg">₹{b.savingLakh.toFixed(1)} L</span> a year.
          </p>
      </Readout>
    </ToolGrid>
      <div className="min-w-0 border border-line p-5 max-[820px]:p-3">
        <svg viewBox="0 0 600 270" role="img" aria-label={`Cost against annual volume. Lines cross at ${formatIN(b.breakEvenVolume)} parts.`} className="block h-auto w-full">
          <g stroke="rgba(150,172,214,.14)" strokeWidth="1">
            <line x1="40" y1="20" x2="580" y2="20" /><line x1="40" y1="90" x2="580" y2="90" /><line x1="40" y1="160" x2="580" y2="160" />
            <line x1="40" y1="230" x2="580" y2="230" stroke="rgba(150,172,214,.4)" />
            <line x1="40" y1="20" x2="40" y2="230" stroke="rgba(150,172,214,.4)" />
          </g>
          <path d={`M${X(0)} ${Y(0)} L${X(MAX_VOL)} ${Y(OUTSOURCE_PER_PART * MAX_VOL)}`} fill="none" stroke="#7DD3FC" strokeWidth="2.5" />
          <path d={`M${X(0)} ${Y(b.fixed)} L${X(MAX_VOL)} ${Y(b.fixed + IN_HOUSE_PER_PART * MAX_VOL)}`} fill="none" stroke="#F5A524" strokeWidth="2.5" />
          <line x1={bx} y1="20" x2={bx} y2="230" stroke="rgba(232,236,243,.5)" strokeDasharray="4 4" />
          <line x1={vx} y1="20" x2={vx} y2="230" stroke="#E8ECF3" strokeWidth="1.5" />
          <circle cx={vx} cy={Y(b.costMake)} r="5" fill="#F5A524" />
          <circle cx={vx} cy={Y(b.costBuy)} r="5" fill="#7DD3FC" />
          <text x="40" y="254" {...AXIS}>0</text>
          <text x="290" y="254" {...AXIS}>10k</text>
          <text x="580" y="254" textAnchor="end" {...AXIS}>20k parts</text>
          <text x="4" y="16" {...AXIS}>₹160 L</text>
          <text x={bx - 8} y="36" textAnchor="end" {...AXIS} fill="#E8ECF3">break-even</text>
        </svg>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <span className="flex items-center gap-2"><span className="h-[3px] w-[18px] bg-accent" />Make in-house (tooling + ₹{IN_HOUSE_PER_PART} / part)</span>
          <span className="flex items-center gap-2"><span className="h-[3px] w-[18px] bg-note" />Outsource (₹{OUTSOURCE_PER_PART} / part)</span>
        </div>
      </div>
    </div>
  );
}
