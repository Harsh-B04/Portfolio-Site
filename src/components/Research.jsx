import { research } from '../data/site.js';
import Section from './layout/Section.jsx';
import { Panel, Tag } from './ui/index.jsx';

export default function Research() {
  const p = research.patent;
  return (
    <Section id="research" number="02" label="Research & publications" title="On the record">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-8">
        <Panel as="article" className="col-span-full flex flex-wrap items-start gap-x-12 gap-y-6 p-14 max-[820px]:p-7">
          <div className="flex-none" aria-hidden="true">
            <div className="font-mono text-[13px] text-accent">[01]</div>
            <div className="mt-2 font-display text-[80px] font-bold leading-none text-accent">P</div>
          </div>
          <div className="flex-[1_1_420px] min-w-0">
            <div className="flex flex-wrap gap-2">{p.tags.map((t, i) => <Tag key={t} accent={i === 0}>{t}</Tag>)}</div>
            <h3 className="mt-4 font-display text-[30px] font-semibold leading-[1.2] max-[820px]:text-2xl">{p.title}</h3>
            <p className="mt-3 max-w-[720px] text-muted">{p.body}</p>
            <div className="mt-4 font-mono text-[13px] text-dim">{p.meta}</div>
          </div>
        </Panel>
        {research.items.map((r, i) => (
          <Panel as="article" key={r.title} className="p-7">
            <div className="font-mono text-[13px] text-accent">[0{i + 2}]</div>
            <div className="mt-3.5 flex flex-wrap gap-2">{r.tags.map((t, j) => <Tag key={t} accent={j === 0}>{t}</Tag>)}</div>
            <h3 className="mt-3.5 font-display text-[22px] font-semibold leading-[1.3]">{r.title}</h3>
            <div className="mt-4 font-mono text-xs text-dim">{r.meta} · <a className="inline-flex min-h-touch items-center" href={r.link.href}>{r.link.label}</a></div>
          </Panel>
        ))}
      </div>
    </Section>
  );
}
