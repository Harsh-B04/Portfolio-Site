import { useState } from 'react';
import { Label, Tag } from '../ui/index.jsx';

// x / y are percentages of the image box. Nudge them if the photo's parts sit elsewhere.
const SPOTS = [
  { id: 'steering', n: 1, x: 50, y: 37.9, t: 'Steering', body: 'Direct linkage from the wheel to the front stub axles. [Add ratio and Ackermann geometry.]' },
  { id: 'chassis', n: 2, x: 32.5, y: 60, t: 'Chassis', body: 'Tubular frame carrying the driver, engine and brake mounts. [Add tube material and size.]' },
  { id: 'brakes', n: 3, x: 50, y: 81.4, t: 'Brakes · my subsystem', body: 'Hydraulic disc brake. Rotor, caliper and pedal ratio were sized from the numbers in T-05. [Add rotor diameter, caliper and pedal ratio.]' },
];

export default function KartTool() {
  const [id, setId] = useState('brakes');
  const s = SPOTS.find((x) => x.id === id);
  return (
    <div className="flex flex-wrap items-center gap-9">
      <div className="flex flex-[1_1_260px] justify-center">
        <div className="relative aspect-[400/560] w-full max-w-[300px] border border-line">
          <img src="/gokart.webp" alt="The team's go-kart, seen from above" width="300" height="420" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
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
