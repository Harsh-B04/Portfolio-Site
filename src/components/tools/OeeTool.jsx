import { useState } from 'react';
import { oee, formatIN, SHIFT_MIN, IDEAL_CYCLE_S } from '../../lib/calc.ts';
import { Slider, Meter, Tag, Label, BigNumber } from '../ui/index.jsx';

export default function OeeTool() {
  const [dt, setDt] = useState(45);
  const [ct, setCt] = useState(52);
  const [scrap, setScrap] = useState(3);
  const o = oee(dt, ct, scrap);
  const p1 = (x) => (x * 100).toFixed(1);
  return (
    <div className="flex flex-wrap gap-9">
      <div className="flex flex-[1_1_260px] flex-col gap-4">
        <Slider id="oee-dt" label="Unplanned downtime per shift" value={dt} display={`${dt} min`} min={0} max={180} step={5} onChange={setDt} />
        <Slider id="oee-ct" label={`Actual cycle time (ideal ${IDEAL_CYCLE_S} s)`} value={ct} display={`${ct} s`} min={45} max={90} step={1} onChange={setCt} />
        <Slider id="oee-sc" label="Scrap rate" value={scrap} display={`${scrap} %`} min={0} max={20} step={0.5} onChange={setScrap} />
        <Label className="mt-1">Basis: one {SHIFT_MIN}-min shift</Label>
      </div>
      <div className="flex-[1_1_280px]" aria-live="polite">
        <Label>OEE</Label>
        <BigNumber className="mb-1.5 mt-2 text-accent">{p1(o.value)}%</BigNumber>
        <Tag accent>{o.verdict}</Tag>
        <div className="mt-6 flex flex-col gap-3.5">
          <Meter label="Availability" value={`${p1(o.a)}%`} pct={o.a * 100} />
          <Meter label="Performance" value={`${p1(o.p)}%`} pct={o.p * 100} />
          <Meter label="Quality" value={`${p1(o.q)}%`} pct={o.q * 100} />
        </div>
        <p className="mt-5 text-sm text-muted">
          Good parts this shift: <span className="font-mono font-semibold text-fg">{formatIN(o.goodParts)}</span>. Biggest loss: <span className="text-fg">{o.biggestLoss}</span>.
        </p>
      </div>
    </div>
  );
}
