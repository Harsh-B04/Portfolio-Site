import { useState } from 'react';
import { makeVsBuy, MAKE_SCORES, BUY_SCORES } from '../../lib/calc.ts';
import { Slider, Meter, Label } from '../ui/index.jsx';

const CRITERIA = [['cost', 'Cost', 'Cost'], ['quality', 'Quality', 'Qual'], ['lead', 'Lead time', 'Lead'], ['capacity', 'Capacity', 'Cap']];

export default function MakeBuyTool() {
  const [w, setW] = useState({ cost: 40, quality: 30, lead: 15, capacity: 15 });
  const r = makeVsBuy(w);
  return (
    <div className="flex flex-wrap gap-9">
      <div className="flex flex-[1_1_260px] flex-col gap-3">
        <Label>Criteria weights</Label>
        {CRITERIA.map(([k, name]) => (
          <Slider key={k} id={`mvb-${k}`} label={name} value={w[k]} min={0} max={100} step={5} onChange={(v) => setW({ ...w, [k]: v })} />
        ))}
      </div>
      <div className="flex-[1_1_300px]" aria-live="polite">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse font-mono text-[13px]">
            <caption className="sr-only">Illustrative scores out of 10</caption>
            <thead>
              <tr className="text-left text-dim">
                <th scope="col" className="py-2 font-medium">Score /10</th>
                {CRITERIA.map(([k, , short]) => <th key={k} scope="col" className="p-2 font-medium">{short}</th>)}
              </tr>
            </thead>
            <tbody>
              {[['Make in-house', MAKE_SCORES], ['Buy from supplier', BUY_SCORES]].map(([name, s]) => (
                <tr key={name} className="border-t border-line">
                  <th scope="row" className="py-2.5 text-left font-normal">{name}</th>
                  {CRITERIA.map(([k]) => <td key={k} className="p-2">{s[k]}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex flex-col gap-3.5">
          <Meter label="Make" value={r.make.toFixed(2)} pct={r.make * 10} tone={r.winner === 'make' ? 'accent' : 'note'} />
          <Meter label="Buy" value={r.buy.toFixed(2)} pct={r.buy * 10} tone={r.winner === 'buy' ? 'accent' : 'note'} />
        </div>
        <Label className="mt-6">Decision</Label>
        <div className="mt-1.5 font-display text-[34px] font-semibold leading-tight text-accent">{r.decision}</div>
        <Label className="mt-3">Illustrative scores</Label>
      </div>
    </div>
  );
}
