import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const { heroStats, personal } = portfolioData;
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      initStars();
    };

    window.addEventListener('resize', handleResize);

    // Mouse parallax tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = (e.clientX - rect.left - width / 2) * 0.04;
      targetMouseY = (e.clientY - rect.top - height / 2) * 0.04;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 3-layer parallax starfield
    let stars = [];

    const initStars = () => {
      stars = [];
      const isMobile = width < 768;
      // Reduce particle count by 50% on mobile
      const baseCount = isMobile ? 65 : 140;

      for (let i = 0; i < baseCount; i++) {
        // Layer distribution: 60% Far, 30% Mid, 10% Near
        const rand = Math.random();
        let layer, radius, baseAlpha, parallaxFactor, speedMult;

        if (rand < 0.60) {
          // FAR LAYER: tiny, dim, slow
          layer = 'far';
          radius = Math.random() * 0.4 + 0.35; // 0.35 - 0.75px
          baseAlpha = Math.random() * 0.25 + 0.15; // 0.15 - 0.40
          parallaxFactor = 0.18;
          speedMult = 0.03;
        } else if (rand < 0.90) {
          // MID LAYER: medium size and speed
          layer = 'mid';
          radius = Math.random() * 0.5 + 0.8; // 0.8 - 1.3px
          baseAlpha = Math.random() * 0.3 + 0.4; // 0.40 - 0.70
          parallaxFactor = 0.50;
          speedMult = 0.06;
        } else {
          // NEAR LAYER: larger, brighter, subtle glow, fast parallax
          layer = 'near';
          radius = Math.random() * 0.8 + 1.4; // 1.4 - 2.2px
          baseAlpha = Math.random() * 0.25 + 0.75; // 0.75 - 1.0
          parallaxFactor = 0.95;
          speedMult = 0.09;
        }

        // Color variance: 65% neutral white, 20% warm amber, 15% cool blue-white
        const colorRand = Math.random();
        let colorType = 'white';
        if (colorRand < 0.20) {
          colorType = 'amber';
        } else if (colorRand < 0.35) {
          colorType = 'blue';
        }

        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius,
          baseAlpha,
          currentAlpha: baseAlpha,
          layer,
          parallaxFactor,
          speedX: (Math.random() - 0.5) * speedMult,
          speedY: (Math.random() - 0.5) * speedMult,
          twinkleSpeed: Math.random() * 0.02 + 0.006,
          twinklePhase: Math.random() * Math.PI * 2,
          colorType,
        });
      }
    };

    initStars();

    // Render loop
    const render = () => {
      // Smooth lerp for mouse parallax
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        // Drift
        star.x += star.speedX;
        star.y += star.speedY;

        // Boundaries wrap
        if (star.x < 0) star.x = width;
        if (star.x > width) star.x = 0;
        if (star.y < 0) star.y = height;
        if (star.y > height) star.y = 0;

        // Twinkle calculation
        star.twinklePhase += star.twinkleSpeed;
        const alpha = star.baseAlpha + Math.sin(star.twinklePhase) * 0.2;
        const clampedAlpha = Math.max(0.08, Math.min(1.0, alpha));

        // Parallax position offset
        const drawX = star.x + mouseX * star.parallaxFactor;
        const drawY = star.y + mouseY * star.parallaxFactor;

        // Near stars get a soft subtle radial glow
        if (star.layer === 'near') {
          const glowRadius = star.radius * 2.8;
          const gradient = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, glowRadius);
          if (star.colorType === 'amber') {
            gradient.addColorStop(0, `rgba(245, 158, 11, ${clampedAlpha * 0.9})`);
            gradient.addColorStop(0.5, `rgba(245, 158, 11, ${clampedAlpha * 0.25})`);
            gradient.addColorStop(1, 'rgba(245, 158, 11, 0)');
          } else {
            gradient.addColorStop(0, `rgba(255, 255, 255, ${clampedAlpha * 0.9})`);
            gradient.addColorStop(0.5, `rgba(210, 230, 255, ${clampedAlpha * 0.2})`);
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
          }
          ctx.beginPath();
          ctx.arc(drawX, drawY, glowRadius, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();
        }

        // Draw star core
        ctx.beginPath();
        ctx.arc(drawX, drawY, star.radius, 0, Math.PI * 2);

        if (star.colorType === 'amber') {
          ctx.fillStyle = `rgba(245, 158, 11, ${clampedAlpha})`;
        } else if (star.colorType === 'blue') {
          ctx.fillStyle = `rgba(200, 225, 255, ${clampedAlpha})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${clampedAlpha})`;
        }
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center text-kh-white overflow-hidden bg-[#050505] pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* ─── 3-Layer Generative Starfield Canvas ─── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* ─── Off-Center Soft Nebula Color Wash (Amber/Deep Blue/Purple at 4-6% opacity) ─── */}
      <div
        className="absolute top-[5%] right-[-5%] w-[65vw] max-w-[800px] h-[65vw] max-h-[800px] rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at 65% 35%, rgba(245, 158, 11, 0.05) 0%, rgba(99, 102, 241, 0.04) 40%, rgba(139, 92, 246, 0.02) 65%, transparent 80%)',
          filter: 'blur(80px)',
        }}
      />
      
      {/* Subtle depth gradient at bottom-left */}
      <div
        className="absolute bottom-[-10%] left-[-10%] w-[50vw] max-w-[600px] h-[50vw] max-h-[600px] rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(30, 58, 138, 0.03) 0%, transparent 70%)',
          filter: 'blur(90px)',
        }}
      />

      {/* ─── Main Content Container (strictly matching Nav container grid) ─── */}
      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-6 sm:px-10">
        
        {/* Top-aligned 2-column grid on desktop, single-column stack on mobile/tablet */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start w-full">
          
          {/* Left Column: Headline, Bio & CTAs (7 cols on desktop / full on mobile) */}
          <div className="md:col-span-7 flex flex-col items-start text-left">
            
            {/* Kicker label with perfectly baseline-centered bullet */}
            <div className="inline-flex items-center gap-2.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-kh-accent flex-shrink-0 animate-pulse" />
              <span className="font-sans text-[11px] sm:text-[12px] uppercase tracking-[0.25em] text-kh-accent font-semibold leading-none">
                Mechanical Engineering Student
              </span>
            </div>

            {/* Name with crisp, flat display serif */}
            <h1 className="font-serif font-bold text-[40px] sm:text-6xl md:text-6xl lg:text-[76px] xl:text-[84px] leading-[1.05] tracking-tight text-white mb-6">
              Harsh Balaji
            </h1>

            {/* Hero Subhead — short, punchy tagline */}
            <p className="font-sans text-[17px] sm:text-lg md:text-xl text-gray-300 leading-relaxed max-w-[540px] mb-8 sm:mb-10 font-normal">
              {personal.heroSubhead || "Research. Design. Build. Repeat."}
            </p>

            {/* CTAs: Identical height (h-12), identical padding, uppercase spacing, mobile stacked */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="#about"
                className="h-12 px-8 font-sans text-xs uppercase tracking-[0.2em] font-semibold border border-kh-accent text-kh-accent bg-kh-accent/5 hover:bg-kh-accent hover:text-black transition-all duration-300 inline-flex items-center justify-center rounded-none hover:shadow-[0_0_25px_rgba(245,158,11,0.25)] text-center"
              >
                Explore
              </a>
              <button
                onClick={onOpenResume}
                className="h-12 px-8 font-sans text-xs uppercase tracking-[0.2em] font-semibold border border-white/20 text-white/80 hover:border-white/50 hover:bg-white/5 hover:text-white transition-all duration-300 inline-flex items-center justify-center rounded-none text-center"
              >
                Resume
              </button>
            </div>

          </div>

          {/* Right Column: Key Metrics (5 cols on desktop / 2x2 grid on mobile/tablet) */}
          <div className="md:col-span-5 w-full flex flex-col items-start md:items-end mt-4 md:mt-0">
            <div className="w-full max-w-full md:max-w-[340px]">
              
              <div className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-semibold mb-3 md:text-right">
                Key Metrics
              </div>

              {/* Responsive: 2x2 grid on <md screens, 4-row vertical stack on >=md */}
              <div className="grid grid-cols-2 md:grid-cols-1 gap-3 sm:gap-4">
                {heroStats.map((stat, idx) => {
                  const isLead = idx === 0; // CGPA is the lead stat

                  return (
                    <div
                      key={idx}
                      className={`relative bg-[#0a0a0a]/85 backdrop-blur-md p-4 sm:p-5 transition-all duration-300 flex flex-col justify-between border-l-[3px] border-l-kh-accent border-y-0 border-r-0 group ${
                        isLead 
                          ? 'shadow-[inset_0_0_20px_rgba(245,158,11,0.06)] bg-gradient-to-r from-kh-accent/[0.08] to-transparent' 
                          : 'hover:bg-[#111]'
                      }`}
                    >
                      <div className="mb-2">
                        <span className="font-sans text-[11px] sm:text-xs uppercase tracking-wider text-gray-300 group-hover:text-kh-white transition-colors font-medium">
                          {stat.label}
                        </span>
                      </div>

                      <div className={`font-serif font-bold text-kh-accent transition-all ${
                        isLead ? 'text-3xl sm:text-4xl lg:text-[42px]' : 'text-2xl sm:text-3xl lg:text-3xl'
                      }`}>
                        {stat.number}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* ─── Minimal Animated Chevron (Bottom Center) ─── */}
      <a
        href="#about"
        aria-label="Scroll down to About"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/30 hover:text-kh-accent transition-colors duration-300 p-2"
      >
        <svg
          className="w-5 h-5 animate-bounce"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </a>
    </section>
  );
}
