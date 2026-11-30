import { person, recordSheet } from '../data/site.js';
import { Panel, Label, buttonClass } from './ui/index.jsx';
import { pad } from './layout/Section.jsx';

// Faint dashed orbit behind the record sheet. Spins slowly; still for reduced motion.
const Orbit = () => (
  <svg viewBox="0 0 520 520" width="620" height="620" aria-hidden="true"
    className="pointer-events-none absolute -right-[150px] -top-[60px] opacity-55 max-[820px]:-right-[260px] max-[820px]:top-[180px] max-[820px]:opacity-35">
    <g fill="none" stroke="rgba(125,211,252,.22)" strokeWidth="1">
      <circle cx="260" cy="260" r="120" />
      <circle cx="260" cy="260" r="190" strokeDasharray="2 6" />
      <circle cx="260" cy="260" r="250" />
      <line x1="0" y1="260" x2="520" y2="260" strokeDasharray="10 4 2 4" />
      <line x1="260" y1="0" x2="260" y2="520" strokeDasharray="10 4 2 4" />
    </g>
  </svg>
);
const OrbitDots = () => (
  <svg viewBox="0 0 520 520" width="620" height="620" aria-hidden="true"
    className="pointer-events-none absolute -right-[150px] -top-[60px] opacity-55 will-change-transform motion-safe:animate-orbit max-[820px]:hidden">
    <circle cx="450" cy="260" r="5" fill="#F5A524" />
    <circle cx="260" cy="10" r="3" fill="#7DD3FC" />
  </svg>
);

const RecordSheet = () => (
  <Panel className="max-w-[440px] flex-[1_1_360px]">
    <div className="flex justify-between border-b border-line px-[18px] py-3">
      <span className="label">Record sheet</span><span className="label">HB-001 · Rev C</span>
    </div>
    <dl className="m-0 grid grid-cols-2">
      {recordSheet.map((r, i) => (
        <div key={r.label} className={`px-[18px] py-[22px] ${i % 2 === 0 ? 'border-r border-line' : ''} ${i < 2 ? 'border-b border-line' : ''}`}>
          <dt className="label">{r.label}</dt>
          <dd className="m-0">
            <span className={`mt-2 block font-display text-[44px] font-semibold leading-[1.1] ${r.accent ? 'text-accent' : ''}`}>{r.value}</span>
            <span className="text-[13px] text-muted">{r.note}</span>
          </dd>
        </div>
      ))}
    </dl>
  </Panel>
);

export default function Hero({ onOpenCv }) {
  return (
    <section className={`${pad} relative pb-12 pt-24 max-[820px]:pb-12 max-[820px]:pt-14`} aria-labelledby="hero-name">
      <Orbit /><OrbitDots />
      <div className="relative flex flex-wrap items-end gap-[72px] max-[820px]:gap-12">
        <div className="min-w-0 flex-[1_1_560px]">
          <Label className="flex items-center gap-2.5 !text-accent">
            <span className="h-2 w-2 rounded-full bg-accent motion-safe:animate-blink" aria-hidden="true" />
            {person.kicker}
          </Label>
          <h1 id="hero-name" className="mt-[22px] font-display text-[92px] font-bold leading-[.95] tracking-[-.035em] max-[820px]:text-[52px]">{person.name}</h1>
          <p className="mt-9 max-w-[540px] text-[21px] leading-[1.6] text-lead max-[820px]:text-lg">{person.intro}</p>
          <p className="label mt-7 !text-note">{person.open}</p>
          <div className="mt-12 flex flex-wrap gap-3.5">
            <a className={buttonClass('primary')} href="#bench">
              Try a live calculator
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M12 5v14m0 0l-6-6m6 6l6-6" /></svg>
            </a>
            <button type="button" className={buttonClass('ghost')} onClick={onOpenCv} aria-haspopup="dialog">View CV</button>
          </div>
        </div>
        <RecordSheet />
      </div>
    </section>
  );
}
