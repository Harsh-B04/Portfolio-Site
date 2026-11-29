import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import AttrackTestTimeline from './simulation/AttrackTestTimeline';
import AttrackSameScore from './simulation/AttrackSameScore';
import BrakeBiasCalculator from './simulation/BrakeBiasCalculator';
import KartHotspot from './simulation/KartHotspot';
import FadeInSection from './FadeInSection';
import { Brain, LineChart, Wrench, Map } from 'lucide-react';

export default function ProjectsSection() {
  const { projects } = portfolioData;
  const [selectedImg, setSelectedImg] = useState(null);
  const [attrackTab, setAttrackTab] = useState('timeline'); // 'timeline' | 'samescore'
  const [kartTab, setKartTab] = useState('bias'); // 'bias' | 'hotspot'

  return (
    <section id="projects" className="relative py-32 border-b border-kh-accent/10">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-kh-accent/20 to-transparent" />
      {/* Subtle ambient glow */}
      <div 
        className="absolute top-1/4 left-[-10%] w-[550px] h-[550px] bg-kh-accent/[0.02] blur-[110px] rounded-full pointer-events-none z-0" 
      />

      <div className="relative z-10 max-w-[860px] mx-auto px-6 sm:px-10">

        <FadeInSection>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-kh-white mb-16">Projects</h2>
        </FadeInSection>

        <div className="space-y-12">
          {projects.map((proj, idx) => (
            <FadeInSection key={idx} className="cosmic-card p-6 sm:p-8">

              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-sans font-semibold text-xl text-kh-white">
                  {proj.title}
                </h3>
                <span className="font-sans text-[14px] text-gray-400 whitespace-nowrap ml-4">
                  {proj.period}
                </span>
              </div>

              <div className="font-sans text-[15px] text-kh-accent font-medium mb-4">
                {proj.org} {proj.badge && <span className="text-gray-500 ml-2 text-xs uppercase tracking-wider">— {proj.badge}</span>}
              </div>

              {proj.bullets ? (
                <ul className="list-disc pl-5 space-y-2.5 font-sans text-[15px] text-gray-300 leading-[1.6] mb-6">
                  {proj.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              ) : (
                <p className="font-sans text-[15px] text-gray-300 leading-[1.6] mb-6">
                  {proj.body}
                </p>
              )}

              <div className="flex flex-wrap gap-2 pt-4 border-t border-kh-accent/10 mb-6">
                {proj.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="mono-tag">{tag}</span>
                ))}
              </div>

              {/* ─── ATTRACK WIDGETS ─── */}
              {proj.title.includes('Attrack') && (
                <>
                  <div className="mt-2 mb-6 flex">
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between border border-kh-accent/30 text-white/90 px-5 py-3 hover:border-kh-accent hover:bg-kh-accent/10 hover:text-white hover:shadow-[0_0_20px_rgba(245,158,11,0.15)] transition-all duration-300"
                    >
                      <span className="font-sans font-bold text-xs uppercase tracking-wider">Visit Live Attrack Platform</span>
                      <span className="ml-4 font-mono text-base group-hover:translate-x-1 group-hover:text-kh-accent transition-transform">↗</span>
                    </a>
                  </div>

                  {/* Attrack tab switcher */}
                  <div className="border-t border-kh-accent/10 pt-6">
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <h4 className="font-sans font-bold text-lg text-kh-white">
                        How Attrack Sees a Test
                      </h4>
                      <span className="mono-tag !bg-kh-accent/10 !text-kh-accent border-kh-accent/30 flex-shrink-0">Interactive</span>
                    </div>

                    <div className="flex flex-wrap gap-2.5 mb-5">
                      {[
                        { id: 'timeline',  label: 'Test Timeline',        icon: <LineChart size={13} /> },
                        { id: 'samescore', label: 'Same Score, Different Story', icon: <Brain size={13} /> },
                      ].map(t => {
                        const isActive = attrackTab === t.id;
                        return (
                          <button
                            key={t.id}
                            onClick={() => setAttrackTab(t.id)}
                            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                              isActive
                                ? 'bg-kh-accent text-black shadow-sm'
                                : 'border border-kh-accent/20 text-gray-300 bg-transparent hover:border-kh-accent/60 hover:text-kh-accent'
                            }`}
                          >
                            {t.icon} {t.label}
                          </button>
                        );
                      })}
                    </div>

                    {attrackTab === 'timeline'  && <AttrackTestTimeline />}
                    {attrackTab === 'samescore' && <AttrackSameScore />}
                  </div>
                </>
              )}

              {/* ─── GO-KART WIDGETS ─── */}
              {proj.title.includes('Go-Kart') && (
                <div className="border-t border-kh-accent/10 pt-6">
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <h4 className="font-sans font-bold text-lg text-kh-white">
                        Design Tools
                      </h4>
                      <span className="mono-tag !bg-kh-accent/10 !text-kh-accent border-kh-accent/30 flex-shrink-0">Real Specs — Not a Demo</span>
                    </div>

                  <div className="flex flex-wrap gap-2.5 mb-5">
                    {[
                      { id: 'bias',    label: 'Brake Bias Calculator', icon: <Wrench size={13} /> },
                      { id: 'hotspot', label: 'Kart Hotspot Diagram',  icon: <Map size={13} /> },
                    ].map(t => {
                      const isActive = kartTab === t.id;
                      return (
                        <button
                          key={t.id}
                          onClick={() => setKartTab(t.id)}
                          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                            isActive
                              ? 'bg-kh-accent text-black shadow-sm'
                              : 'border border-kh-accent/20 text-gray-300 bg-transparent hover:border-kh-accent/60 hover:text-kh-accent'
                          }`}
                        >
                          {t.icon} {t.label}
                        </button>
                      );
                    })}
                  </div>

                  {kartTab === 'bias'    && <BrakeBiasCalculator />}
                  {kartTab === 'hotspot' && <KartHotspot />}
                </div>
              )}

            </FadeInSection>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImg && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8 backdrop-blur-sm">
          <button
            className="absolute top-6 right-6 sm:top-10 sm:right-10 text-white/50 hover:text-white font-sans text-sm tracking-widest uppercase transition-colors"
            onClick={() => setSelectedImg(null)}
          >
            Close ✕
          </button>
          <img src={selectedImg} alt="Fullscreen View" className="max-w-full max-h-[80vh] object-contain" />
        </div>
      )}
    </section>
  );
}
