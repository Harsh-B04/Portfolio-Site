import { skills, education, certifications } from '../data/site.js';
import { pad } from './layout/Section.jsx';
import { Panel, Label } from './ui/index.jsx';

export default function Credentials() {
  return (
    <section className={`${pad} py-20 max-[820px]:py-14`} aria-label="Skills, education and certifications">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-8">
        <Panel className="p-10 max-[820px]:p-7">
          <h2 className="label !text-accent">§ 05 · Skills</h2>
          {skills.map((s, i) => (
            <div key={s.label}>
              <Label className={i ? 'mt-4' : 'mt-5'}>{s.label}</Label>
              <p className="mt-2">{s.text}</p>
            </div>
          ))}
        </Panel>
        <Panel className="p-10 max-[820px]:p-7">
          <h2 className="label !text-accent">§ 06 · Education</h2>
          <h3 className="mt-5 font-display text-[22px] font-semibold">{education.degree}</h3>
          <div className="text-muted">{education.school}</div>
          <div className="mt-4 flex items-baseline gap-2.5"><span className="font-display text-[40px] font-semibold text-accent">{education.cgpa}</span><span className="label">CGPA / 10</span></div>
        </Panel>
        <Panel className="p-10 max-[820px]:p-7">
          <h2 className="label !text-accent">§ 07 · Certifications</h2>
          <ul className="mt-5 flex list-none flex-col gap-3.5 p-0">
            {certifications.map((c, i) => (
              <li key={c.name} className="flex gap-3.5"><span className="pt-0.5 font-mono text-[13px] text-dim" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><span><span className="block font-medium leading-snug">{c.name}</span><span className="mt-0.5 block font-mono text-xs text-muted">{c.by}</span></span></li>
            ))}
          </ul>
        </Panel>
      </div>
    </section>
  );
}
