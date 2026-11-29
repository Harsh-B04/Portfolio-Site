import React from 'react';
import { portfolioData } from '../data/portfolioData';
import FadeInSection from './FadeInSection';

export default function AboutSection() {
  const { aboutCards, personal } = portfolioData;

  return (
    <section id="about" className="relative py-32 border-b border-kh-accent/10">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-kh-accent/20 to-transparent" />
      {/* Subtle off-center ambient glow */}
      <div 
        className="absolute top-1/4 right-[-10%] w-[500px] h-[500px] bg-kh-accent/[0.02] blur-[100px] rounded-full pointer-events-none z-0" 
      />

      <div className="max-w-[860px] mx-auto px-6 sm:px-10 relative z-10">
        
        <FadeInSection>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-kh-white mb-16">About Me</h2>
        </FadeInSection>

        <FadeInSection className="mb-16 space-y-5">
          {personal.aboutParagraphs ? (
            personal.aboutParagraphs.map((para, idx) => (
              <p key={idx} className="font-sans text-base sm:text-lg text-gray-300 leading-relaxed font-light">
                {para}
              </p>
            ))
          ) : (
            <p className="font-sans text-base sm:text-lg text-gray-300 leading-relaxed font-light">
              {personal.summary}
            </p>
          )}
        </FadeInSection>

        <div className="grid sm:grid-cols-2 gap-6">
          {aboutCards.map((card, idx) => (
            <FadeInSection key={idx} className="cosmic-card p-6 sm:p-8">
              <h3 className="font-sans font-bold text-lg text-kh-white mb-3">
                {card.title}
              </h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed">
                {card.desc}
              </p>
            </FadeInSection>
          ))}
        </div>

      </div>
    </section>
  );
}
