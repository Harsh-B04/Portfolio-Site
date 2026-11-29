import React from 'react';

export default function Footer({ onOpenResume }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] py-12 border-t border-kh-accent/10">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        <div className="font-sans text-[14px] text-kh-gray">
          &copy; {new Date().getFullYear()} Harsh Balaji. All rights reserved.
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={onOpenResume}
            className="font-sans text-[14px] text-kh-white hover:text-kh-accent transition-colors"
          >
            Resume
          </button>
          <button
            onClick={scrollToTop}
            className="font-sans text-[14px] text-kh-white hover:text-kh-accent transition-colors"
          >
            Back to Top ↑
          </button>
        </div>

      </div>
    </footer>
  );
}
