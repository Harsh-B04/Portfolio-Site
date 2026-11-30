import { useState } from 'react';
import { brakeBias, H_OVER_L } from '../../lib/calc.ts';
import { Slider, Label, BigNumber, ToolGrid, Inputs, Readout } from '../ui/index.jsx';

export default function BrakeBiasTool() {
  const [wf, setWf] = useState(42);
  const [dec, setDec] = useState(0.9);
  const [mu, setMu] = useState(1.1);
  const b = brakeBias(wf, dec, mu);
  const front = b.front.toFixed(0), rear = b.rear.toFixed(0);
  return (
    <ToolGrid>
      <Inputs>
        <Slider id="bb-wf" label="Static weight on front axle" value={wf} display={`${wf} %`} min={30} max={55} step={1} onChange={setWf} />
        <Slider id="bb-dec" label="Target deceleration" value={dec} display={`${dec.toFixed(2)} g`} min={0.3} max={1.5} step={0.05} onChange={setDec} />
        <Slider id="bb-mu" label="Tyre friction μ" value={mu} display={mu.toFixed(2)} min={0.5} max={1.5} step={0.05} onChange={setMu} />
        <Label className="mt-1">Assumed CG height / wheelbase = {H_OVER_L}</Label>
      </Inputs>
      <Readout aria-live="polite">
        <Label>Ideal front brake bias</Label>
        <BigNumber className="mb-4 mt-2 text-accent">{front}%</BigNumber>
        <div className="flex h-12 border border-line-strong font-mono text-xs font-semibold tracking-[.08em]" role="img" aria-label={`Front ${front}%, rear ${rear}%`}>
          <div className="flex items-center bg-accent/85 pl-3 text-accent-ink" style={{ width: `${front}%` }}>FRONT {front}%</div>
          <div className="flex flex-1 items-center justify-end bg-note/[.18] pr-3 text-note">REAR {rear}%</div>
        </div>
        <p className="mt-5 text-sm text-muted">Load moves forward under braking: front axle goes from {wf}% static to {front}% dynamic at {b.effectiveDecel.toFixed(2)} g.</p>
        {b.overGrip && (
          <p className="mt-3.5 border border-coral/40 px-3 py-2.5 font-mono text-[13px] text-coral-soft" role="status">
            Target exceeds grip. Tyres lock at {mu.toFixed(2)} g, so bias is set for that.
          </p>
        )}
      </Readout>
    </ToolGrid>
  );
}
