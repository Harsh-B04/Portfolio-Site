import { useState } from 'react';
import { testScore } from '../../lib/calc.ts';
import { Segment, Label, Readout } from '../ui/index.jsx';

const STUDENTS = {
  a: { name: 'Student A', tag: 'Profile 1', c: 32, w: 4, read: 'Accurate but slow. 14 questions never attempted.', fix: 'Advice: timed sectional drills. The marks are in the skipped questions.' },
  b: { name: 'Student B', tag: 'Profile 2', c: 34, w: 12, read: 'Fast but guessing. 12 wrong answers cost 6 marks.', fix: 'Advice: stop attempting below 50% confidence. Accuracy first.' },
};

export default function AttrackTool() {
  const [k, setK] = useState('a');
  const s = STUDENTS[k];
  const r = testScore(s.c, s.w);
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {Object.entries(STUDENTS).map(([id, x]) => (
          <Segment key={id} on={id === k} onClick={() => setK(id)} kicker={x.tag}>{x.name} · {testScore(x.c, x.w).score} / 100</Segment>
        ))}
      </div>
      <Readout className="mt-6 flex flex-wrap gap-8" aria-live="polite">
        <div className="flex-[1_1_320px]">
          <Label>50 questions · +2 correct · −0.5 wrong</Label>
          <div className="mt-3 flex h-11 border border-line-strong" role="img" aria-label={`${s.c} correct, ${s.w} wrong, ${r.skipped} skipped`}>
            <div className="bg-note/75" style={{ width: `${s.c * 2}%` }} />
            <div className="bg-coral/70" style={{ width: `${s.w * 2}%` }} />
            <div className="flex-1 bg-[repeating-linear-gradient(45deg,transparent_0_6px,rgba(150,172,214,.18)_6px_7px)]" />
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px] text-muted">
            <span><span className="text-note" aria-hidden="true">■</span> {s.c} correct</span>
            <span><span className="text-coral" aria-hidden="true">■</span> {s.w} wrong</span>
            <span><span className="text-dim" aria-hidden="true">▨</span> {r.skipped} skipped</span>
            <span>Accuracy {r.accuracy}%</span>
          </div>
        </div>
        <div className="flex-[1_1_260px]">
          <Label className="!text-note">Attrack's read</Label>
          <p className="mt-2.5 text-[17px]">{s.read}</p>
          <p className="mt-3 border-l-2 border-accent pl-3 text-muted">{s.fix}</p>
        </div>
      </Readout>
    </div>
  );
}
