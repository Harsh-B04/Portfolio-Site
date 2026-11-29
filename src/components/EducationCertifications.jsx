import React from 'react';
import { GraduationCap, Award, Users } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function EducationCertifications() {
  const { education, certifications, activities } = portfolioData;

  return (
    <section id="education" className="py-20 border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
            Education & Credentials
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl font-light">
            Academic qualifications, verified industry certifications, and leadership initiatives.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Education Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              <span>Academic Education</span>
            </h3>

            <div className="space-y-4">
              {/* B.Tech */}
              <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-800 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-base font-bold text-slate-100">
                    {education[0].degree}
                  </span>
                  <span className="text-xs font-mono text-cyan-400 font-semibold">
                    {education[0].timeline}
                  </span>
                </div>

                <div className="text-xs text-slate-400">
                  {education[0].institution}
                </div>

                <div className="pt-2 text-xs text-slate-300">
                  <strong>Academic Standing:</strong> {education[0].score}
                </div>

                <div className="text-xs text-slate-400 pt-1">
                  <strong className="text-slate-300">Relevant Coursework:</strong>{' '}
                  {education[0].coursework.join(', ')}
                </div>
              </div>

              {/* Schooling */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-800 space-y-1">
                  <div className="text-xs font-mono text-cyan-400 font-medium">Class XII · 2022</div>
                  <div className="text-xs font-bold text-slate-200">{education[1].institution}</div>
                  <div className="text-xs text-slate-300">85% Overall</div>
                  <div className="text-[11px] text-amber-300 font-mono pt-1">Subject Topper, Engineering Graphics</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-800 space-y-1">
                  <div className="text-xs font-mono text-cyan-400 font-medium">Class X · 2020</div>
                  <div className="text-xs font-bold text-slate-200">{education[2].institution}</div>
                  <div className="text-xs text-slate-300">83% Overall</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Certifications & Activities */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-cyan-400" />
              <span>Certifications & Activities</span>
            </h3>

            {/* Certifications */}
            <div className="p-5 rounded-xl bg-slate-900/50 border border-slate-800 space-y-3">
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider pb-1 border-b border-slate-800">
                Certifications
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {certifications.map((c, i) => (
                  <li key={i} className="flex justify-between items-center py-0.5">
                    <span className="text-slate-200 font-medium">{c.name}</span>
                    <span className="text-xs font-mono text-slate-500">{c.issuer} ({c.year})</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Activities */}
            <div className="p-5 rounded-xl bg-slate-900/50 border border-slate-800 space-y-3">
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider pb-1 border-b border-slate-800">
                Conferences & Community
              </div>
              <ul className="space-y-2 text-xs text-slate-300 font-light">
                {activities.map((a, i) => (
                  <li key={i} className="space-y-0.5">
                    <div className="font-medium text-slate-200">{a.role}</div>
                    <div className="text-slate-400 text-[11px]">{a.event} — {a.desc}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
