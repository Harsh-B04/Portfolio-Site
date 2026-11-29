import React from 'react';
import { portfolioData } from '../data/portfolioData';
import FadeInSection from './FadeInSection';

export default function SkillsMatrix() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="relative py-32 border-b border-kh-accent/10">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-kh-accent/20 to-transparent" />
      <div
        className="absolute top-1/3 left-[-5%] w-[450px] h-[450px] bg-kh-accent/[0.02] blur-[100px] rounded-full pointer-events-none z-0"
      />

      <div className="relative z-10 max-w-[860px] mx-auto px-6 sm:px-10">

        <FadeInSection>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-kh-white mb-4">
            Technical Competencies
          </h2>
          <p className="font-sans text-[15px] text-gray-400 mb-16 leading-relaxed">
            Core engineering design software, programming languages, analytical modelling tools, and testing standards.
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((group) => (
            <FadeInSection key={group.category} className="cosmic-card p-6 sm:p-8 flex flex-col">
              <h3 className="font-mono text-xs uppercase tracking-widest text-kh-accent pb-3 mb-5 border-b border-kh-accent/20 font-bold">
                {group.category}
              </h3>
              <div className="space-y-3.5 flex-1">
                {group.items.map((item, idx) => {
                  const label = typeof item === 'string' ? item : item.name;
                  return (
                    <div key={idx} className="font-sans font-semibold text-[14px] text-kh-white leading-tight">
                      {label}
                    </div>
                  );
                })}
              </div>
            </FadeInSection>
          ))}
        </div>

      </div>
    </section>
  );
}
