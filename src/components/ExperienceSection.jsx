import React from 'react';
import { portfolioData } from '../data/portfolioData';
import SimulationDashboard from './simulation/SimulationDashboard';
import FadeInSection from './FadeInSection';

export default function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="relative py-32 border-b border-kh-accent/10">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-kh-accent/20 to-transparent" />
      {/* Subtle ambient glow */}
      <div 
        className="absolute top-1/2 right-[-8%] w-[500px] h-[500px] bg-kh-accent/[0.02] blur-[100px] rounded-full pointer-events-none z-0" 
      />

      <div className="relative z-10 max-w-[860px] mx-auto px-6 sm:px-10">

        <FadeInSection>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-kh-white mb-16">Experience</h2>
        </FadeInSection>

        <div className="space-y-12">
          {experience.map((exp, idx) => (
            <FadeInSection key={idx} className="cosmic-card p-6 sm:p-8">
              
              {/* Role Header & Summary (Two columns on desktop) */}
              <div className="flex flex-col md:flex-row gap-4 md:gap-8">
                
                {/* Period & Location */}
                <div className="md:w-[200px] flex-shrink-0">
                  <div className="font-sans text-[15px] text-kh-white font-semibold">
                    {exp.period}
                  </div>
                  <div className="font-sans text-[14px] text-gray-400 mt-1">
                    {exp.location}
                  </div>
                </div>

                {/* Role & Bullets */}
                <div className="flex-grow">
                  <h3 className="font-sans font-semibold text-xl text-kh-white mb-1">
                    {exp.role}
                  </h3>
                  <div className="font-sans text-[16px] text-kh-accent mb-4 font-medium">
                    {exp.org}
                  </div>
                  {exp.bullets ? (
                    <ul className="list-disc pl-5 space-y-2.5 font-sans text-[15px] text-gray-300 leading-[1.6] mb-4">
                      {exp.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="font-sans text-[15px] text-gray-300 leading-[1.6] mb-4">
                      {exp.body}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="mono-tag">{tag}</span>
                    ))}
                  </div>
                </div>

              </div>
              
              {/* Full-Width Simulation Section for Hero MotoCorp */}
              {exp.org === "Hero MotoCorp Ltd." && (
                <div className="mt-8 pt-8 border-t border-kh-accent/10 w-full">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <h4 className="font-sans font-bold text-lg text-kh-white">
                      Interactive Operations Simulation
                    </h4>
                    <span className="mono-tag !bg-kh-accent/10 !text-kh-accent border-kh-accent/30 flex-shrink-0">
                      Live Demo
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-6">
                    Three interactive tools demonstrating the core analytical frameworks: OEE calculation, Make-vs-Buy decision matrix, and Capacity-Cost breakeven analysis.
                  </p>
                  
                  {/* Full-width container spanning complete card width */}
                  <div className="w-full">
                    <SimulationDashboard />
                  </div>
                </div>
              )}

            </FadeInSection>
          ))}
        </div>

      </div>
    </section>
  );
}
