import { useRef, useState } from 'react';
import { TOOLS, toolById } from '../data/tools.js';
import Section from './layout/Section.jsx';
import { Panel, Label } from './ui/index.jsx';

// WAI-ARIA tabs: arrow keys move between tools (Left/Up = previous, Right/Down = next, Home/End).
export default function Bench({ active, onSelect }) {
  const tabs = useRef({});
  const cur = toolById(active);
  const { Component } = cur;
  const [copied, setCopied] = useState(false);
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(window.location.href.split('#')[0]); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked: ignore */ }
  };

  const onKey = (e) => {
    const i = TOOLS.findIndex((t) => t.id === active);
    const go = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: TOOLS.length - 1 }[e.key];
    if (go === undefined) return;
    e.preventDefault();
    const next = TOOLS[(go + TOOLS.length) % TOOLS.length];
    onSelect(next.id);
    tabs.current[next.id]?.focus();
  };

  return (
    <Section id="bench" number="01" label="Engineering bench" title="Six tools to try">
      <div className="flex flex-wrap items-start gap-10 max-[820px]:gap-6">
        <div role="tablist" aria-label="Tools" aria-orientation="vertical" onKeyDown={onKey}
          className="flex max-w-full flex-[1_1_240px] flex-col gap-2 max-[820px]:grid max-[820px]:grid-cols-2">
          {TOOLS.map((t) => {
            const on = t.id === active;
            return (
              <button key={t.id} ref={(el) => (tabs.current[t.id] = el)} type="button" role="tab" id={`tab-${t.id}`}
                aria-selected={on} aria-controls="bench-panel" tabIndex={on ? 0 : -1} onClick={() => onSelect(t.id)}
                className={`flex min-h-[54px] w-full items-center gap-3.5 border px-3.5 py-2.5 text-left text-sm font-medium transition-colors max-[820px]:gap-2 max-[820px]:px-3 max-[820px]:text-[13px] ${on ? 'border-accent/50 bg-accent/[.08] text-fg' : 'border-transparent text-muted hover:border-line hover:text-fg'}`}>
                <span className={`shrink-0 whitespace-nowrap font-mono text-[11px] font-medium tracking-[.06em] ${on ? 'text-accent' : 'text-dim'}`}>{t.code}</span>
                <span>{t.name}</span>
              </button>
            );
          })}
        </div>

        <Panel role="tabpanel" id="bench-panel" aria-labelledby={`tab-${cur.id}`} tabIndex={0}
          className="min-w-0 flex-[999_1_600px] p-12 max-[820px]:p-6">
          <Label className="!text-accent">{cur.code} · {cur.area}</Label>
          <h3 className="mb-2.5 mt-3.5 font-display text-[30px] font-semibold leading-tight">{cur.name}</h3>
          <p className="mb-11 max-w-[560px] text-muted max-[820px]:mb-8">{cur.blurb}</p>
          <Component key={cur.id} />
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <p className="label">From: {cur.source}</p>
            <button type="button" onClick={copyLink} className="label min-h-touch px-1 hover:text-fg" aria-live="polite">{copied ? 'Link copied ✓' : 'Copy link to this tool'}</button>
          </div>
        </Panel>
      </div>
    </Section>
  );
}
