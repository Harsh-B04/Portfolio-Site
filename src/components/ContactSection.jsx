import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import FadeInSection from './FadeInSection';

export default function ContactSection() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-32 border-none">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-kh-accent/20 to-transparent" />
      {/* Subtle ambient glow */}
      <div 
        className="absolute top-1/3 right-[-5%] w-[450px] h-[450px] bg-kh-accent/[0.02] blur-[100px] rounded-full pointer-events-none z-0" 
      />

      <div className="relative z-10 max-w-[860px] mx-auto px-6 sm:px-10">
        
        <FadeInSection>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-kh-white mb-16">Contact</h2>
        </FadeInSection>
        
        <FadeInSection className="w-full">
          <p className="font-sans text-[16px] text-gray-300 leading-[1.8] mb-10 max-w-[650px]">
            Available for research collaborations, R&D roles, and manufacturing engineering opportunities.
          </p>

          <div className="mb-10">
            <a
              href={`mailto:${personal.email}`}
              className="font-sans text-2xl sm:text-3xl font-semibold text-kh-white hover:text-kh-accent transition-colors border-b-2 border-kh-white hover:border-kh-accent pb-1 inline-block"
            >
              {personal.email}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <a
              href={`mailto:${personal.email}`}
              className="btn-primary"
            >
              Email Me
            </a>
            <button
              onClick={handleCopy}
              className="btn-ghost-light"
            >
              {copied ? 'Copied to clipboard' : 'Copy Email'}
            </button>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost-light group"
            >
              LinkedIn <span className="group-hover:translate-x-1 group-hover:text-kh-accent transition-transform ml-1">↗</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-kh-accent/10 w-full">
            <div className="flex flex-col">
              <div className="font-sans text-xs uppercase tracking-wider text-kh-gray font-semibold mb-1">
                Location
              </div>
              <div className="font-sans text-[15px] text-kh-white">
                {personal.location}
              </div>
            </div>
            <div className="flex flex-col">
              <div className="font-sans text-xs uppercase tracking-wider text-kh-gray font-semibold mb-1">
                Attrack Platform
              </div>
              <div>
                <a href={personal.attrackLive} target="_blank" rel="noopener noreferrer" className="font-sans text-[15px] text-kh-accent hover:underline inline-flex items-center gap-1">
                  Live Platform ↗
                </a>
              </div>
            </div>
          </div>
        </FadeInSection>

      </div>
    </section>
  );
}
