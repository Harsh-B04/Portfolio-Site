import { useEffect, useState } from 'react';
import { person } from '../data/site.js';

// Rocket intro from the old site: a short countdown, then the "rocket" launches off the top.
// Plays once per browser session and never for people who turn animations off.
const shouldSkip = () => {
  try {
    return sessionStorage.getItem('introSeen') === '1' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
};

export default function Loader() {
  const [gone, setGone] = useState(shouldSkip);
  const [count, setCount] = useState(30);
  const [launched, setLaunched] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (gone) return undefined;
    try { sessionStorage.setItem('introSeen', '1'); } catch { /* private mode */ }
    const timers = [];
    const tick = setInterval(() => setCount((c) => {
      if (c <= 1) {
        clearInterval(tick);
        setLaunched(true);
        timers.push(setTimeout(() => setFading(true), 750));
        timers.push(setTimeout(() => setGone(true), 1150));
        return 0;
      }
      return c - 1;
    }), 20);
    return () => { clearInterval(tick); timers.forEach(clearTimeout); };
  }, [gone]);

  if (gone) return null;

  return (
    <div aria-hidden="true" onClick={() => setGone(true)}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-end bg-space pb-32 transition-opacity duration-500 ${fading ? 'opacity-0' : 'opacity-100'}`}>
      <div className={`flex flex-col items-center gap-4 ${launched ? 'animate-launch' : ''}`}>
        <div className="relative h-12 w-[2px] bg-fg">
          {launched && <div className="absolute left-1/2 top-full h-8 w-4 -translate-x-1/2 animate-exhaust rounded-full bg-accent/60 blur-md" />}
        </div>
        <div className="mt-4 font-mono text-xs font-semibold uppercase tracking-[.2em] text-accent">T-minus {count}</div>
        <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-dim">{person.name}</div>
      </div>
    </div>
  );
}
