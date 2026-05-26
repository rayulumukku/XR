import React from 'react';
import { motion, animate } from 'framer-motion';

export default function Hero({ staggerContainer, fadeUpVariant }) {
  const handleScrollToBottom = () => {
    const duration = 8500; // 8.5 seconds for cinematic playback
    const start = window.scrollY;
    const target = document.documentElement.scrollHeight - window.innerHeight;
    const distance = target - start;
    let startTime = null;

    const htmlEl = document.documentElement;
    const originalScrollBehavior = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = 'auto';

    function easeInOutQuad(t, b, c, d) {
      t /= d / 2;
      if (t < 1) return (c / 2) * t * t + b;
      t--;
      return (-c / 2) * (t * (t - 2) - 1) + b;
    }

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = easeInOutQuad(timeElapsed, start, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      } else {
        window.scrollTo(0, target);
        htmlEl.style.scrollBehavior = originalScrollBehavior;
      }
    }

    requestAnimationFrame(animation);
  };

  const companies = [
    { name: 'Philips', style: 'font-sans font-bold tracking-tight text-white/60 text-lg md:text-2xl hover:text-white transition-colors duration-300' },
    { name: 'ISB', style: 'font-sans font-extrabold tracking-widest text-white/40 text-base md:text-xl hover:text-red-500 transition-colors duration-300' },
    { name: 'upGrad', style: 'font-sans font-light text-white/50 text-lg md:text-2xl hover:text-white transition-colors duration-300', boldPart: 'Grad', boldStyle: 'font-black text-red-500' },
    { name: 'growtree', style: 'font-mono font-medium tracking-tighter text-emerald-500/70 text-lg md:text-2xl hover:text-emerald-400 transition-colors duration-300' },
    { name: 'Wharton', style: 'font-serif italic font-semibold text-white/60 text-lg md:text-2xl hover:text-amber-100 transition-colors duration-300' },
    { name: 'Greenko', style: 'font-sans font-bold text-green-500/70 text-lg md:text-2xl hover:text-green-400 transition-colors duration-300' },
    { name: 'Apollo', style: 'font-sans tracking-[0.2em] font-extrabold text-sky-400/70 text-base md:text-xl hover:text-sky-300 transition-colors duration-300' },
    { name: 'BITS Pilani', style: 'font-serif font-bold text-white/50 text-sm md:text-lg border border-white/20 px-2.5 py-0.5 rounded hover:border-white transition-all duration-300' },
    { name: 'L&T', style: 'font-sans font-black text-yellow-500/70 text-xl md:text-2xl hover:text-yellow-400 transition-colors duration-300' },
    { name: 'ITC', style: 'font-serif font-black tracking-widest text-white/60 text-lg md:text-2xl hover:text-white transition-colors duration-300' }
  ];

  return (
    <main className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 pt-32 pb-20 z-10 overflow-hidden" id="hero">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="max-w-[90vw] mx-auto w-full relative z-10"
      >
        <motion.h1 variants={fadeUpVariant} className="text-[12vw] md:text-[8vw] font-black leading-[0.9] tracking-tighter uppercase">
          Elevate <br/>
          <span className="text-outline text-outline-hover transition-all duration-300">Your Vision</span>
        </motion.h1>
 
        <motion.div variants={fadeUpVariant} className="mt-8 md:mt-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <p className="text-xl md:text-2xl font-light max-w-xl leading-relaxed text-white/70">
            We merge <strong className="text-white font-normal">behavioral science</strong>, <strong className="text-white font-normal">neuromarketing</strong>, and <strong className="text-white font-normal">world-class design</strong> to create digital marketing experiences that refuse to be ignored.
          </p>
          
          <button 
            onClick={handleScrollToBottom}
            className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-white text-black flex items-center justify-center text-sm font-bold uppercase tracking-widest hover:scale-95 transition-transform duration-300 shrink-0 text-center select-none cursor-pointer border-none outline-none"
          >
            Explore
          </button>
        </motion.div>

        {/* Scrolling Partner Logos Section (Below description, tight margins) */}
        <motion.div 
          variants={fadeUpVariant} 
          className="w-full mt-10 md:mt-14 border-t border-white/10 pt-8"
        >
          <div className="marquee-container">
            <div className="marquee-content flex gap-16 items-center">
              {/* Set 1 */}
              {companies.map((co, idx) => (
                <div key={`co-1-${idx}`} className="flex items-center shrink-0">
                  <span className={co.style}>
                    {co.boldPart ? (
                      <>
                        {co.name.replace(co.boldPart, '')}
                        <span className={co.boldStyle}>{co.boldPart}</span>
                      </>
                    ) : (
                      co.name
                    )}
                  </span>
                </div>
              ))}
              {/* Set 2 (for infinite loop) */}
              {companies.map((co, idx) => (
                <div key={`co-2-${idx}`} className="flex items-center shrink-0">
                  <span className={co.style}>
                    {co.boldPart ? (
                      <>
                        {co.name.replace(co.boldPart, '')}
                        <span className={co.boldStyle}>{co.boldPart}</span>
                      </>
                    ) : (
                      co.name
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] bg-white/5 blur-[100px] rounded-full pointer-events-none -z-20"></div>
    </main>
  );
}
