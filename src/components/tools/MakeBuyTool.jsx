import { useState } from 'react';
import { makeVsBuy, MAKE_SCORES, BUY_SCORES } from '../../lib/calc.ts';
import { Slider, Meter, Label, ToolGrid, Inputs, Readout } from '../ui/index.jsx';

const CRITERIA = [['cost', 'Cost', 'Cost'], ['quality', 'Quality', 'Qual'], ['lead', 'Lead time', 'Lead'], ['capacity', 'Capacity', 'Cap']];

export default function MakeBuyTool() {
  const [w, setW] = useState({ cost: 40, quality: 30, lead: 15, capacity: 15 });
  const r = makeVsBuy(w);
  return (
    <ToolGrid>
      <Inputs title="How much each criterion matters">
        {CRITERIA.map(([k, name]) => (
          <Slider key={k} id={`mvb-${k}`} label={name} value={w[k]} min={0} max={100} step={5} onChange={(v) => setW({ ...w, [k]: v })} />
        ))}
      </Inputs>
      <Readout aria-live="polite">
        <Label>Decision</Label>
        <div className="mt-2 font-display text-[34px] font-semibold leading-tight text-accent">{r.decision}</div>
        <div className="mt-5 flex flex-col gap-4">
          <Meter label="Weighted score · make" value={r.make.toFixed(2)} pct={r.make * 10} tone={r.winner === 'make' ? 'accent' : 'note'} />
          <Meter label="Weighted score · buy" value={r.buy.toFixed(2)} pct={r.buy * 10} tone={r.winner === 'buy' ? 'accent' : 'note'} />
        </div>
        <div className="mt-7 overflow-x-auto border-t border-line pt-5">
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
        <Label className="mt-3">Scores are illustrative</Label>
      </Readout>
    </ToolGrid>
  );
}
