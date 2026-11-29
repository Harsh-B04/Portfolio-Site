import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import FadeInSection from './FadeInSection';

export default function ResearchSection() {
  const { research } = portfolioData;
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyCitation = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="research" className="relative py-32 border-b border-kh-accent/10">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-kh-accent/20 to-transparent" />
      {/* Subtle ambient glow */}
      <div 
        className="absolute top-1/3 left-[-5%] w-[450px] h-[450px] bg-kh-accent/[0.02] blur-[100px] rounded-full pointer-events-none z-0" 
      />

      <div className="relative z-10 max-w-[860px] mx-auto px-6 sm:px-10">

        <FadeInSection>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-kh-white mb-16">Research & Publications</h2>
        </FadeInSection>
        
        <div className="space-y-12">
          
          {/* Patent */}
          <FadeInSection className="cosmic-card p-6 sm:p-8">
            <div className="flex flex-wrap justify-between items-baseline gap-2 mb-4">
              <h3 className="font-sans font-semibold text-xl text-kh-white">
                Patent (Filed) — {research.patent.title}
              </h3>
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-kh-accent">
                {research.patent.status} ({research.patent.timeline})
              </span>
            </div>

            <p className="font-sans text-[15px] text-gray-300 leading-[1.6] mb-6">
              {research.patent.body}
            </p>

            <div className="pt-4 border-t border-kh-accent/10">
              <div className="flex flex-wrap gap-2">
                {research.patent.tags.map((t, idx) => (
                  <span key={idx} className="mono-tag">{t}</span>
                ))}
              </div>
            </div>
          </FadeInSection>

          {/* Review Paper */}
          <FadeInSection className="cosmic-card p-6 sm:p-8">
            <div className="flex flex-wrap justify-between items-baseline gap-2 mb-4">
              <h3 className="font-sans font-semibold text-xl text-kh-white">
                Review Paper — {research.reviewPaper.title}
              </h3>
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-kh-accent">
                {research.reviewPaper.status}
              </span>
            </div>

            <p className="font-sans text-[15px] text-gray-300 leading-[1.6] mb-6">
              {research.reviewPaper.body}
            </p>

            <div className="pt-4 border-t border-kh-accent/10">
              <div className="flex flex-wrap gap-2">
                {research.reviewPaper.tags.map((t, idx) => (
                  <span key={idx} className="mono-tag">{t}</span>
                ))}
              </div>
            </div>
          </FadeInSection>

          {/* Book Chapters — Elsevier & Taylor & Francis */}
          {research.bookChapters.map((ch, idx) => (
            <FadeInSection key={ch.id || idx} className="cosmic-card p-6 sm:p-8">
              <div className="flex flex-wrap justify-between items-baseline gap-2 mb-4">
                <h3 className="font-sans font-semibold text-xl text-kh-white">
                  Book Chapter — "{ch.title}"
                </h3>
                <span className="font-sans text-xs font-semibold uppercase tracking-wider text-kh-accent">
                  {ch.status} ({ch.timeline})
                </span>
              </div>

              <p className="font-sans text-[15px] text-gray-300 leading-[1.6] mb-6">
                {ch.body}
              </p>

              <div className="pt-4 border-t border-kh-accent/10">
                <div className="flex flex-wrap gap-2">
                  {ch.tags.map((t, tIdx) => (
                    <span key={tIdx} className="mono-tag">{t}</span>
                  ))}
                </div>
              </div>
            </FadeInSection>
          ))}

        </div>
      </div>
    </section>
  );
}
