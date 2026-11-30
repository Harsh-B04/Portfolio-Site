import { useState } from 'react';
import { Label, Tag } from '../ui/index.jsx';

const TEXT = {
  steering: { t: 'Steering', body: 'Direct linkage from the wheel to the front stub axles.' },
  chassis: { t: 'Chassis', body: 'Tubular frame carrying the driver, engine and brake mounts. Cut, welded and machined by the team.' },
  brakes: { t: 'Brakes · my subsystem', body: 'The braking system I designed and fabricated with the brakes team, from layout to assembly.' },
};

// Two photos of the same kart. x / y are percentages of each image box; nudge them if a dot sits off its part.
const VIEWS = {
  side: {
    label: 'Side view', src: '/kart-side.webp', w: 1100, h: 723, alt: "Side view of the team's go-kart",
    spots: [{ id: 'steering', n: 1, x: 42, y: 30 }, { id: 'chassis', n: 2, x: 15, y: 60 }, { id: 'brakes', n: 3, x: 78, y: 66.5 }],
  },
  front: {
    label: 'Front view', src: '/gokart.webp', w: 600, h: 609, alt: "Front view of the team's go-kart",
    spots: [{ id: 'steering', n: 1, x: 58, y: 30 }, { id: 'chassis', n: 2, x: 24, y: 58 }, { id: 'brakes', n: 3, x: 68, y: 70 }],
  },
};

export default function KartTool() {
  const [view, setView] = useState('side');
  const [id, setId] = useState('brakes');
  const v = VIEWS[view];
  const n = v.spots.find((x) => x.id === id).n;
  const s = TEXT[id];
  return (
    <div>
      <div className="mb-6 flex gap-2" role="group" aria-label="Photo">
        {Object.entries(VIEWS).map(([k, x]) => (
          <button key={k} type="button" aria-pressed={k === view} onClick={() => setView(k)}
            className={`min-h-touch border px-4 font-mono text-xs font-semibold uppercase tracking-[.1em] transition-colors ${k === view ? 'border-accent bg-accent/[.08] text-fg' : 'border-line text-muted hover:border-line-strong hover:text-fg'}`}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-10">
        <div className="flex justify-center">
          <div className={`relative w-full ${view === 'side' ? 'max-w-[600px]' : 'max-w-[400px]'}`} style={{ aspectRatio: `${v.w} / ${v.h}` }}>
            <img src={v.src} alt={v.alt} width={v.w} height={v.h} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
            {v.spots.map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === id} aria-label={`${x.n}: ${TEXT[x.id].t}`} onClick={() => setId(x.id)}
                style={{ left: `${x.x}%`, top: `${x.y}%` }}
                className={`absolute -ml-[22px] -mt-[22px] h-11 w-11 rounded-full border-[1.5px] border-accent font-mono text-[13px] font-semibold shadow-[0_0_0_4px_rgba(5,7,13,.35)] ${x.id === id ? 'bg-accent text-accent-ink' : 'bg-[rgba(5,7,13,.8)] text-accent hover:bg-accent/20'}`}>
                {x.n}
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite">
          <Label className="!text-note">Hotspot {n}</Label>
          <h4 className="mt-2 font-display text-[26px] font-semibold">{s.t}</h4>
          <p className="mt-3 text-base text-muted">{s.body}</p>
          <Tag accent className="mt-5">Emerging Team of the Year · IKR 2025</Tag>
        </div>
      </div>
    </div>
  );
}
