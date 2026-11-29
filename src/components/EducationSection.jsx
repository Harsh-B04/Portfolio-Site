import React from 'react';
import { portfolioData } from '../data/portfolioData';
import FadeInSection from './FadeInSection';

export default function EducationSection() {
  const { education, certifications, activities } = portfolioData;

  return (
    <section id="education" className="relative py-32 border-b border-kh-accent/10">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-kh-accent/20 to-transparent" />
      {/* Subtle ambient glow */}
      <div 
        className="absolute top-1/4 left-[-8%] w-[500px] h-[500px] bg-kh-accent/[0.02] blur-[100px] rounded-full pointer-events-none z-0" 
      />

      <div className="relative z-10 max-w-[860px] mx-auto px-6 sm:px-10">

        <FadeInSection>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-kh-white mb-16">Education & Credentials</h2>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">
          
          {/* Education */}
          <FadeInSection className="cosmic-card p-6 sm:p-8">
            <h3 className="font-sans text-lg font-semibold text-kh-accent mb-6 border-b border-kh-accent/20 pb-2">
              Education
            </h3>
            
            <div className="space-y-8">
              {education.map((edu, idx) => (
                <div key={idx} className={idx > 0 ? "pt-6 border-t border-kh-accent/10" : ""}>
                  <div className="font-sans font-semibold text-lg text-kh-white">
                    {edu.degree}
                  </div>
                  <div className="font-sans text-[15px] text-kh-white mb-1">
                    {edu.institution}
                  </div>
                  <div className="font-sans text-[14px] text-gray-400">
                    {edu.period} — <span className="font-medium text-kh-white">{edu.grade}</span>
                  </div>
                  {edu.details && (
                    <p className="font-sans text-[14px] text-kh-accent mt-1.5 font-medium">
                      {edu.details}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </FadeInSection>

          {/* Certifications & Activities */}
          <FadeInSection className="space-y-8 h-full">
            <div className="cosmic-card p-6 sm:p-8 h-full">
              <h3 className="font-sans text-lg font-semibold text-kh-accent mb-6 border-b border-kh-accent/20 pb-2">
                Certifications & Activities
              </h3>
              
              <div className="space-y-6">
                <div>
                  <div className="font-sans text-xs uppercase tracking-wider text-kh-gray font-semibold mb-3">
                    Certifications
                  </div>
                  <div className="space-y-3">
                    {certifications.map((c, i) => (
                      <div key={i} className="flex justify-between items-baseline gap-2">
                        <span className="font-sans font-medium text-[15px] text-kh-white">
                          {c.name}
                        </span>
                        <span className="font-sans text-[13px] text-gray-400 whitespace-nowrap">
                          {c.year}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="pt-6 border-t border-kh-accent/10">
                  <div className="font-sans text-xs uppercase tracking-wider text-kh-gray font-semibold mb-3">
                    Activities & Leadership
                  </div>
                  <div className="space-y-3">
                    {activities.map((a, i) => (
                      <div key={`act-${i}`} className="space-y-0.5">
                        <div className="font-sans font-medium text-[15px] text-kh-white">
                          {a.role}
                        </div>
                        <div className="font-sans text-[13px] text-gray-400">
                          {a.event}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeInSection>

        </div>

      </div>
    </section>
  );
}
