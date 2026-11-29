import React from 'react';
import { portfolioData } from '../data/portfolioData';
import FadeInSection from './FadeInSection';

export default function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="relative py-32 border-b border-kh-accent/10">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-kh-accent/20 to-transparent" />
      {/* Subtle ambient glow */}
      <div 
        className="absolute top-1/3 right-[-5%] w-[450px] h-[450px] bg-kh-accent/[0.02] blur-[100px] rounded-full pointer-events-none z-0" 
      />

      <div className="relative z-10 max-w-[860px] mx-auto px-6 sm:px-10">

        <FadeInSection>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-kh-white mb-16">Technical Skills</h2>
        </FadeInSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((grp, idx) => (
            <FadeInSection key={idx} className="cosmic-card p-6">
              <h3 className="font-sans text-[13px] uppercase tracking-wider text-kh-accent font-semibold border-b border-kh-accent/20 pb-2 mb-4">
                {grp.category}
              </h3>

              <ul className="space-y-2.5">
                {grp.items.map((item, i) => {
                  const label = typeof item === 'string' ? item : item.name;
                  return (
                    <li key={i} className="font-sans text-[14px] text-gray-300 flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-kh-accent/80 flex-shrink-0" />
                      <span className="text-kh-white font-medium">{label}</span>
                    </li>
                  );
                })}
              </ul>
            </FadeInSection>
          ))}
        </div>

      </div>
    </section>
  );
}
