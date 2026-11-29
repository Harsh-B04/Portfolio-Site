import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const { personal, research, experience, projects, skills, education, certifications, activities } = portfolioData;
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => window.print();

  const handleCopyText = () => {
    const resumeText = `
HARSH BALAJI
Email: ${personal.email} | Location: ${personal.location}

PROFILE
${personal.summary}

EDUCATION
${education.map(e => `${e.degree} — ${e.institution} (${e.period})\nGrade: ${e.grade}${e.details ? ` | ${e.details}` : ''}`).join('\n\n')}

EXPERIENCE
${experience.map(e => `${e.role} — ${e.org} (${e.period})\n${e.bullets ? e.bullets.map(b => `• ${b}`).join('\n') : e.body}`).join('\n\n')}

RESEARCH & PUBLICATIONS
• Patent (Filed): ${research.patent.title} (${research.patent.timeline})
  ${research.patent.body}
• Review Paper: ${research.reviewPaper.title} (${research.reviewPaper.timeline})
  ${research.reviewPaper.body}
${research.bookChapters.map(c => `• Book Chapter: "${c.title}" (${c.status}, ${c.timeline})\n  ${c.body}`).join('\n')}

PROJECTS
${projects.map(p => `• ${p.title} (${p.period})${p.badge ? ` — ${p.badge}` : ''}\n  ${p.bullets ? p.bullets.map(b => `  - ${b}`).join('\n') : p.body}`).join('\n\n')}

TECHNICAL SKILLS
${skills.map(s => `${s.category}: ${s.items.map(i => typeof i === 'string' ? i : i.name).join(', ')}`).join('\n')}

CERTIFICATIONS & ACTIVITIES
Certifications: ${certifications.map(c => `${c.name} (${c.year})`).join(' · ')}
Activities: ${activities.map(a => `${a.role} — ${a.event}`).join(' · ')}
    `.trim();

    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[90] overflow-y-auto bg-kh-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      
      <div className="relative w-full max-w-4xl bg-[#0a0a0a] text-kh-white shadow-2xl border border-kh-accent/20 flex flex-col max-h-[90vh]">
        
        {/* Control Bar */}
        <div className="p-4 bg-kh-black border-b border-kh-accent/10 flex items-center justify-between flex-shrink-0">
          <div className="font-sans font-semibold text-sm text-kh-white">
            Harsh Balaji — Resume
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-4 font-sans text-sm font-medium">
            <a href="/Harsh_Balaji_Resume.pdf" download="Harsh_Balaji_Resume.pdf" className="text-kh-accent hover:text-kh-white transition-colors bg-kh-white/5 hover:bg-kh-white/10 px-3 py-1 rounded">
              Download PDF
            </a>
            <button onClick={handleCopyText} className="text-kh-gray hover:text-kh-white transition-colors px-2">
              {copied ? 'Copied' : 'Copy Text'}
            </button>
            <button onClick={handlePrint} className="text-kh-gray hover:text-kh-white transition-colors">
              Print
            </button>
            <button onClick={onClose} className="text-xl leading-none text-kh-gray hover:text-kh-white p-1" aria-label="Close">
              ✕
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 sm:p-12 overflow-y-auto space-y-8 font-sans">
          
          {/* Header */}
          <div className="border-b border-kh-accent/10 pb-6 space-y-2">
            <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight">
              Harsh Balaji
            </h1>
            <p className="font-sans text-sm text-kh-accent font-medium">{personal.role}</p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-300 pt-1">
              <span>{personal.email}</span>
              <span className="text-kh-border">|</span>
              <span>{personal.location}</span>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-4">
            <h2 className="text-sm uppercase tracking-wider font-bold border-b border-kh-accent/20 pb-1 text-kh-accent">
              Profile
            </h2>
            <p className="text-[15px] leading-relaxed text-gray-300">{personal.summary}</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm uppercase tracking-wider font-bold border-b border-kh-accent/20 pb-1 text-kh-accent">
              Education
            </h2>
            {education.map((edu, idx) => (
              <div key={idx} className="text-[15px] space-y-1 text-gray-300">
                <div className="flex justify-between font-semibold text-kh-white">
                  <span>{edu.degree} — {edu.institution}</span>
                  <span className="font-normal text-kh-gray">{edu.period}</span>
                </div>
                <div>Grade: <span className="text-kh-white font-medium">{edu.grade}</span></div>
                {edu.details && (
                  <div className="text-kh-accent font-medium">
                    {edu.details}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="text-sm uppercase tracking-wider font-bold border-b border-kh-accent/20 pb-1 text-kh-accent">
              Experience
            </h2>
            {experience.map((exp, idx) => (
              <div key={idx} className="space-y-2 text-[15px] text-gray-300">
                <div className="flex justify-between font-semibold text-kh-white">
                  <span>{exp.role} — {exp.org}</span>
                  <span className="font-normal text-kh-gray">{exp.period}</span>
                </div>
                {exp.bullets ? (
                  <ul className="list-disc pl-5 space-y-1 text-gray-300">
                    {exp.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="leading-relaxed">{exp.body}</p>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="text-sm uppercase tracking-wider font-bold border-b border-kh-accent/20 pb-1 text-kh-accent">
              Research & Publications
            </h2>
            <div className="space-y-2 text-[15px] text-gray-300">
              <div className="flex justify-between font-semibold text-kh-white">
                <span>Patent (Filed) — {research.patent.title}</span>
                <span className="font-normal text-kh-gray">{research.patent.timeline}</span>
              </div>
              <p className="leading-relaxed">{research.patent.body}</p>
            </div>
            <div className="space-y-2 text-[15px] text-gray-300 pt-2">
              <div className="flex justify-between font-semibold text-kh-white">
                <span>Review Paper — {research.reviewPaper.title}</span>
                <span className="font-normal text-kh-gray">{research.reviewPaper.timeline}</span>
              </div>
              <p className="leading-relaxed">{research.reviewPaper.body}</p>
            </div>
            {research.bookChapters.map((ch, idx) => (
              <div key={idx} className="space-y-2 text-[15px] text-gray-300 pt-2">
                <div className="flex justify-between font-semibold text-kh-white">
                  <span>Book Chapter — "{ch.title}"</span>
                  <span className="font-normal text-kh-gray">{ch.timeline}</span>
                </div>
                <p className="leading-relaxed">{ch.body}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="text-sm uppercase tracking-wider font-bold border-b border-kh-accent/20 pb-1 text-kh-accent">
              Projects
            </h2>
            {projects.map((proj, idx) => (
              <div key={idx} className="space-y-2 text-[15px] text-gray-300">
                <div className="flex justify-between font-semibold text-kh-white">
                  <span>{proj.title} ({proj.org})</span>
                  <span className="font-normal text-kh-gray">{proj.period}</span>
                </div>
                {proj.badge && <div className="text-xs text-kh-accent uppercase tracking-wider">{proj.badge}</div>}
                {proj.bullets ? (
                  <ul className="list-disc pl-5 space-y-1 text-gray-300">
                    {proj.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="leading-relaxed">{proj.body}</p>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <h2 className="text-sm uppercase tracking-wider font-bold border-b border-kh-accent/20 pb-1 text-kh-accent">
              Technical Skills
            </h2>
            <div className="text-[15px] space-y-1.5 text-gray-300">
              {skills.map((s, idx) => (
                <p key={idx}>
                  <strong className="text-kh-white">{s.category}:</strong> {s.items.map(i => typeof i === 'string' ? i : i.name).join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <h2 className="text-sm uppercase tracking-wider font-bold border-b border-kh-accent/20 pb-1 text-kh-accent">
              Certifications & Activities
            </h2>
            <p className="text-[14px] text-gray-300">
              <strong className="text-kh-white">Certifications:</strong> {certifications.map(c => `${c.name} (${c.year})`).join(' · ')}
            </p>
            <p className="text-[14px] text-gray-300">
              <strong className="text-kh-white">Activities:</strong> {activities.map(a => `${a.role} — ${a.event}`).join(' · ')}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
