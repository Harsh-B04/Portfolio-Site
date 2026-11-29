import React, { useState, useEffect } from 'react';

export default function Navbar({ onOpenResume }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero',       label: 'Home' },
    { id: 'about',      label: 'About' },
    { id: 'research',   label: 'Research' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects',   label: 'Portfolio' },
    { id: 'skills',     label: 'Skills' },
    { id: 'education',  label: 'Education' },
    { id: 'contact',    label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = navItems.map(item => item.id);
      const scrollPos = window.scrollY + 200;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-kh-accent/10 transition-colors duration-300">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 h-[70px] flex items-center justify-between">
        
        {/* Brand */}
        <a href="#hero" className="font-sans font-semibold text-[15px] text-kh-white tracking-tight whitespace-nowrap hover:text-kh-accent transition-colors">
          Harsh Balaji
        </a>

        {/* Desktop Nav (768px+) */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`font-sans text-[13px] lg:text-[14px] font-normal transition-opacity hover:opacity-100 ${
                activeSection === item.id ? 'text-kh-white underline underline-offset-4 decoration-2 decoration-kh-accent' : 'text-kh-gray hover:text-kh-white'
              }`}
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={onOpenResume}
            className="font-sans text-[13px] lg:text-[14px] font-normal text-kh-gray hover:text-kh-white transition-opacity ml-2"
          >
            Resume
          </button>
        </div>

        {/* Mobile Hamburger (<768px) */}
        <button 
          className="md:hidden flex flex-col justify-center items-center gap-[5px] w-9 h-9 p-1 rounded border border-kh-accent/20 hover:border-kh-accent/50 text-kh-white transition-colors"
          onClick={() => setMenuOpen(true)}
          aria-label="Toggle menu"
        >
          <span className="block w-5 h-[1.5px] bg-kh-white"></span>
          <span className="block w-5 h-[1.5px] bg-kh-white"></span>
          <span className="block w-5 h-[1.5px] bg-kh-white"></span>
        </button>
      </div>

      {/* Mobile Menu Slide-out Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-[#050505]/98 backdrop-blur-xl z-[200] flex flex-col justify-center items-center p-6 animate-in fade-in duration-200">
          <button 
            className="absolute top-5 right-6 text-xl text-gray-400 hover:text-kh-white p-2 transition-colors"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>
          
          <div className="text-[11px] uppercase tracking-[0.25em] text-kh-accent mb-8 font-semibold">
            Navigation
          </div>

          <ul className="flex flex-col items-center gap-6">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`font-serif text-2xl transition-colors ${
                    activeSection === item.id ? 'text-kh-accent font-bold' : 'text-gray-300 hover:text-kh-white'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-4 border-t border-kh-accent/20 w-full text-center">
              <button
                onClick={() => { setMenuOpen(false); onOpenResume(); }}
                className="font-sans text-sm uppercase tracking-widest text-kh-accent font-semibold hover:text-white transition-colors"
              >
                View Resume ↗
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
