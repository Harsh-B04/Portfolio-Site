import { projects } from '../data/site.js';
import Section from './layout/Section.jsx';
import { Panel, Tag, Label, buttonClass } from './ui/index.jsx';

export default function Projects({ onOpenTool }) {
  return (
    <Section id="projects" number="04" label="Projects" title="Built and raced">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-8">
        {projects.map((p) => (
          <Panel as="article" key={p.title} className="flex flex-col gap-5 p-12 max-[820px]:p-7">
            <div className="flex flex-wrap justify-between gap-3"><Tag accent>{p.tag}</Tag><Label>{p.meta}</Label></div>
            <h3 className="font-display text-[28px] font-semibold">{p.title}</h3>
            <p className="text-muted">{p.body}</p>
            <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
              {p.actions.map((a) => a.kind === 'link'
                ? <a key={a.label} className={buttonClass('ghost')} href={a.href} target="_blank" rel="noopener noreferrer">{a.label}</a>
                : <button key={a.label} type="button" className={buttonClass('ghost')} onClick={() => onOpenTool(a.tool)}>{a.label}</button>)}
            </div>
          </Panel>
        ))}
      </div>
    </Section>
  );
}
