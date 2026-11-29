import React, { useEffect, useState } from 'react';

export default function Loader({ onFinish }) {
  const [progress, setProgress] = useState(70);
  // Skip the intro on repeat visits in the same session and for people who prefer reduced motion.
  const [hidden, setHidden] = useState(() => {
    try {
      return sessionStorage.getItem('introSeen') === '1' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  });
  const [launched, setLaunched] = useState(false);

  useEffect(() => {
    if (hidden) return undefined;
    try { sessionStorage.setItem('introSeen', '1'); } catch { /* private mode */ }
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setLaunched(true);
          setTimeout(() => {
            setHidden(true);
            if (onFinish) onFinish();
          }, 800); // Wait for launch animation
          return 100;
        }
        // One step per tick, from 70 to 100
        const increment = 1;
        return Math.min(prev + increment, 100);
      });
    }, 20); // 30 ticks of 20ms = 0.6 s, plus the 0.8 s launch

    return () => clearInterval(timer);
  }, [onFinish]);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-kh-space flex flex-col items-center justify-end pb-32 transition-opacity duration-700 ease-in-out ${
        hidden ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className={`flex flex-col items-center gap-4 transition-transform duration-1000 ease-in ${launched ? 'animate-launch' : ''}`}>
        
        {/* Minimalist Rocket (Just a sharp line) */}
        <div className="w-[2px] h-12 bg-kh-white relative">
          {/* Subtle exhaust glow when launching */}
          {launched && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-4 h-8 bg-kh-accent/60 blur-md rounded-full animate-exhaust" />
          )}
        </div>

        <div className="font-mono text-xs font-semibold tracking-[0.2em] text-kh-accent uppercase mt-4">
          T-Minus {100 - progress}
        </div>
        
        <div className="font-sans text-[10px] tracking-widest text-kh-gray uppercase mt-1">
          Harsh Balaji
        </div>
      </div>
    </div>
  );
}
