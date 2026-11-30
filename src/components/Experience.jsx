import { experience } from '../data/site.js';
import { toolById } from '../data/tools.js';
import Section from './layout/Section.jsx';
import { Label } from './ui/index.jsx';

export default function Experience({ onOpenTool }) {
  return (
    <Section id="experience" number="03" label="Experience" title="Where the tools came from" headerGap="mb-2">
      {experience.map((e) => (
        <div key={e.org} className="flex flex-wrap gap-x-16 gap-y-5 border-b border-line py-14 max-[820px]:py-10">
          <div className="flex-[1_1_240px]">
            <Label>{e.dates}</Label>
            <h3 className="mt-2.5 font-display text-[26px] font-semibold">{e.org}</h3>
            <div className="text-muted">{e.role}</div>
          </div>
          <div className="flex-[3_1_480px] min-w-0">
            <p className="max-w-[560px] text-[17px]">{e.body}</p>
            {e.tools.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2.5">
                {e.tools.map((id) => {
                  const t = toolById(id);
                  return (
                    <button key={id} type="button" onClick={() => onOpenTool(id)}
                      className="min-h-touch border border-accent/55 bg-transparent px-3 font-mono text-[11px] font-medium uppercase tracking-[.08em] text-accent hover:bg-accent/[.08]">
                      → {t.code} {t.name.replace(' calculator', '').replace(' matrix', '')}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      ))}
    </Section>
  );
}
