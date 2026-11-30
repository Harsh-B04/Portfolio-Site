import { useState } from 'react';
import { Label, Tag } from '../ui/index.jsx';

// x / y are percentages of the image box. Nudge them if the photo's parts sit elsewhere.
const SPOTS = [
  { id: 'steering', n: 1, x: 58, y: 30, t: 'Steering', body: 'Direct linkage from the wheel to the front stub axles.' },
  { id: 'chassis', n: 2, x: 24, y: 58, t: 'Chassis', body: 'Tubular frame carrying the driver, engine and brake mounts. Cut, welded and machined by the team.' },
  { id: 'brakes', n: 3, x: 68, y: 70, t: 'Brakes · my subsystem', body: 'The braking system I designed and fabricated with the brakes team, from layout to assembly.' },
];

export default function KartTool() {
  const [id, setId] = useState('brakes');
  const s = SPOTS.find((x) => x.id === id);
  return (
    <div className="flex flex-wrap items-center gap-9">
      <div className="flex flex-[1_1_260px] justify-center">
        <div className="relative aspect-[600/609] w-full max-w-[400px]">
          <img src="/gokart.webp" alt="The team's go-kart" width="600" height="609" loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
          {SPOTS.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === id} aria-label={`${x.n}: ${x.t}`} onClick={() => setId(x.id)}
              style={{ left: `${x.x}%`, top: `${x.y}%` }}
              className={`absolute -ml-[22px] -mt-[22px] h-11 w-11 rounded-full border-[1.5px] border-accent font-mono text-[13px] font-semibold ${x.id === id ? 'bg-accent text-accent-ink' : 'bg-[rgba(5,7,13,.8)] text-accent'}`}>
              {x.n}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-[1_1_300px]" aria-live="polite">
        <Label className="!text-note">Hotspot {s.n}</Label>
        <h4 className="mt-2 font-display text-[26px] font-semibold">{s.t}</h4>
        <p className="mt-3 text-base text-muted">{s.body}</p>
        <Tag accent className="mt-5">Emerging Team of the Year · IKR 2025</Tag>
      </div>
    </div>
  );
}
