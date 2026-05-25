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

  return (
    <main className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 pt-32 pb-20 z-10 overflow-hidden" id="hero">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="max-w-[90vw] mx-auto w-full relative z-10"
      >
        <motion.div variants={fadeUpVariant} className="mb-4">
          <span className="inline-block px-4 py-1 border border-white/20 rounded-full text-xs uppercase tracking-[0.2em] mb-8 bg-white/5 backdrop-blur-sm">
            Digital Marketing & Growth Agency
          </span>
        </motion.div>
        
        <motion.h1 variants={fadeUpVariant} className="text-[12vw] md:text-[8vw] font-black leading-[0.9] tracking-tighter uppercase">
          Elevate <br/>
          <span className="text-outline text-outline-hover transition-all duration-300">Your Vision</span>
        </motion.h1>
 
        <motion.div variants={fadeUpVariant} className="mt-12 md:mt-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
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
      </motion.div>

      <div className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] bg-white/5 blur-[100px] rounded-full pointer-events-none -z-20"></div>
    </main>
  );
}
