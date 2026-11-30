import { useEffect, useState } from 'react';
import { person } from '../../data/site.js';
import { pad } from './Section.jsx';

const LINKS = [['#bench', 'Tools'], ['#research', 'Research'], ['#experience', 'Experience'], ['#projects', 'Projects'], ['#contact', 'Contact']];

export default function Nav({ onOpenCv }) {
  const [here, setHere] = useState('');
  useEffect(() => {
    const els = LINKS.map(([h]) => document.querySelector(h)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setHere(`#${e.target.id}`));
    }, { rootMargin: '-45% 0px -50% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-[rgba(5,7,13,.96)]">
      <div className={`${pad} flex h-[68px] items-center justify-between gap-6`}>
        <a href="#top" className="flex min-h-touch items-center gap-3 text-fg no-underline hover:text-fg">
          <span aria-hidden="true" className="grid h-[34px] w-[34px] place-items-center border-[1.5px] border-accent font-mono text-xs font-semibold text-accent">{person.monogram}</span>
          <span className="font-display text-[17px] font-semibold">{person.name}</span>
        </a>
        <nav aria-label="Sections" className="flex gap-7 max-[820px]:hidden">
          {LINKS.map(([href, text]) => (
            <a key={href} href={href} aria-current={here === href ? 'true' : undefined}
              className={`border-b px-0.5 py-3 text-sm no-underline hover:text-fg ${here === href ? 'border-accent text-fg' : 'border-transparent text-muted'}`}>{text}</a>
          ))}
        </nav>
        <button type="button" onClick={onOpenCv} aria-haspopup="dialog"
          className="inline-flex min-h-touch items-center gap-2.5 border border-accent bg-accent px-4 font-mono text-xs font-semibold uppercase tracking-[.1em] text-accent-ink hover:brightness-110">
          CV
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M12 4v12m0 0l-5-5m5 5l5-5M5 20h14" /></svg>
        </button>
      </div>
    </header>
  );
}
