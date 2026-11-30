import { useState } from 'react';
import { person } from '../data/site.js';
import { pad } from './layout/Section.jsx';
import { Panel, buttonClass } from './ui/index.jsx';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* ignore */ }
  };
  return (
    <section id="contact" className={`${pad} scroll-mt-20 py-24 max-[820px]:py-16`} aria-labelledby="contact-title">
      <Panel className="flex flex-wrap items-end justify-between gap-8 px-14 py-[72px] max-[820px]:px-7 max-[820px]:py-12">
        <div className="flex-[1_1_420px] min-w-0">
          <div className="label !text-accent">§ 08 · Contact</div>
          <h2 id="contact-title" className="mt-3.5 font-display text-5xl font-semibold leading-[1.05] tracking-[-.02em] max-[820px]:text-[34px]">Working on composites or manufacturing? Let's talk.</h2>
        </div>
        <div className="flex flex-[0_1_320px] flex-col gap-2.5 max-[820px]:flex-[1_1_100%]">
          <div className="flex gap-2.5">
            <a className={buttonClass('primary', 'flex-1 justify-center normal-case tracking-normal')} href={`mailto:${person.email}`}>{person.email}</a>
            <button type="button" onClick={copy} className={buttonClass('ghost', 'px-3.5')} aria-live="polite">{copied ? 'Copied' : 'Copy'}</button>
          </div>
          <a className={buttonClass('ghost', 'justify-center')} href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className={buttonClass('ghost', 'justify-center')} href={person.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a className={buttonClass('ghost', 'justify-center')} href={person.cvPath} download>Download CV (PDF)</a>
        </div>
      </Panel>
      <footer className="label mt-[72px] flex flex-wrap justify-between gap-3 border-t border-line pt-6">
        <span>{person.name} · Portfolio</span><span>{person.drawing} · 2026</span>
      </footer>
    </section>
  );
}
