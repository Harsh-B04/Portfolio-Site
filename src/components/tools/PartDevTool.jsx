import { useState } from 'react';
import { Segment, Label } from '../ui/index.jsx';

const STEPS = [
  { t: 'Process flow', body: 'Map every operation the part goes through, from raw casting to final inspection, with the machine and fixture for each.', out: 'Process flow diagram', gate: 'Every operation has an owner and a station.' },
  { t: 'PFMEA', body: 'For each operation, list how it can fail. Rate severity, occurrence and detection, then attack the highest risk numbers first.', out: 'Ranked failure modes with actions', gate: 'No high-severity mode left without a control.' },
  { t: 'Control plan', body: 'Turn the PFMEA into a checklist for the shop floor: what to measure, with which gauge, how often, and what to do when it drifts.', out: 'Control plan per characteristic', gate: 'Gauges exist and operators are trained.' },
  { t: 'ISIR', body: 'The supplier makes initial samples on production tooling, measures them against the drawing and submits the report for approval.', out: 'Initial sample inspection report', gate: 'All drawing dimensions in tolerance: part approved to ship.' },
];

export default function PartDevTool() {
  const [i, setI] = useState(0);
  const s = STEPS[i];
  return (
    <div>
      <div className="flex flex-wrap items-stretch gap-2">
        {STEPS.map((x, n) => <Segment key={x.t} on={n === i} onClick={() => setI(n)} kicker={`STEP ${n + 1}`}>{x.t}</Segment>)}
      </div>
      <div className="mt-7 flex flex-wrap gap-7 border-t border-dashed border-line-strong pt-6" aria-live="polite">
        <div className="flex-[2_1_320px]">
          <Label className="!text-note">{s.t}</Label>
          <p className="mt-2.5 text-[17px] leading-[1.6]">{s.body}</p>
        </div>
        <div className="flex-[1_1_220px]">
          <Label>Output</Label>
          <p className="mt-2.5 text-muted">{s.out}</p>
          <Label className="mt-4">Gate</Label>
          <p className="mt-2.5 text-muted">{s.gate}</p>
        </div>
      </div>
    </div>
  );
}
