import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);
  const [isInteracted, setIsInteracted] = useState(false);

  const steps = [
    { 
      step: 1, 
      title: "Discovery & Demographics", 
      desc: "Analyzing user behavior trends and diagnosing visual hurdles in existing platforms.",
      smallIcon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
          <circle cx="12" cy="12" r="10" strokeOpacity="0.3" />
          <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.3" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
        </svg>
      )
    },
    { 
      step: 2, 
      title: "Neuromarketing Audit", 
      desc: "Evaluating the layout against cognitive load guidelines and attention mapping standards.",
      smallIcon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
          <path d="M9.5 2v20M14.5 2v20" strokeOpacity="0.3" />
          <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity="0.3" />
          <path d="M6 12h12" />
        </svg>
      )
    },
    { 
      step: 3, 
      title: "Structural Wireframing", 
      desc: "Drafting the interface hierarchy with focus on readability patterns and scrolling flows.",
      smallIcon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
          <rect x="3" y="3" width="18" height="18" rx="2" strokeOpacity="0.3" />
          <path d="M9 3v18M3 9h18" strokeOpacity="0.3" />
          <path d="M3 15h18" strokeOpacity="0.2" />
        </svg>
      )
    },
    { 
      step: 4, 
      title: "High-Fidelity UI Design", 
      desc: "Crafting beautiful layouts, sleek animations, and immersive dark modes that match the brand.",
      smallIcon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
          <path d="M12 22C17.5 22 22 17.5 22 12S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10Z" strokeOpacity="0.3" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      )
    },
    { 
      step: 5, 
      title: "Validation & Refinement", 
      desc: "A/B testing critical segments and utilizing live analytics to polish user interactions.",
      smallIcon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
          <path d="M3 3v18h18" strokeOpacity="0.3" />
          <path d="M18.5 7.5L12 14l-3-3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    }
  ];

  useEffect(() => {
    if (isInteracted) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isInteracted, steps.length]);

  const renderVisualizer = (step) => {
    switch(step) {
      case 0:
        return (
          <div className="relative w-full h-full flex items-center justify-center p-4">
            <div className="absolute inset-0 border border-white/5 rounded-2xl flex items-center justify-center">
              <div className="w-3/4 h-3/4 border border-dashed border-white/5 rounded-full" />
              <div className="w-1/2 h-1/2 border border-dashed border-white/5 rounded-full" />
            </div>

            <div className="absolute w-24 h-24 rounded-full bg-[#2ea3f2]/5 blur-xl animate-pulse" />

            <div className="relative w-36 h-36 border border-[#2ea3f2]/20 rounded-full flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full text-[#2ea3f2]/30 absolute animate-spin" style={{ animationDuration: '15s' }}>
                <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 6" fill="none" />
                <line x1="50" y1="2" x2="50" y2="98" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
                <line x1="2" y1="50" x2="98" y2="50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
              </svg>
              <div className="text-center z-10">
                <span className="text-[9px] font-mono text-[#2ea3f2] tracking-wider uppercase font-semibold block mb-1">GAZE HEATMAP</span>
                <span className="text-lg font-mono font-bold text-white tracking-widest">87.4%</span>
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="w-full h-full flex items-center justify-center p-4 relative">
            <svg viewBox="0 0 200 160" className="w-full h-full max-h-[190px]">
              <path 
                d="M100 30 C70 30, 40 50, 40 80 C40 110, 70 130, 100 130" 
                stroke="#2ea3f2" strokeWidth="1" strokeDasharray="3 3" fill="none" strokeOpacity="0.3"
              />
              <path 
                d="M100 30 C130 30, 160 50, 160 80 C160 110, 130 130, 100 130" 
                stroke="#2ea3f2" strokeWidth="1" fill="none" strokeOpacity="0.4"
              />
              <path d="M100 30v100" stroke="#2ea3f2" strokeWidth="0.5" strokeOpacity="0.2" />

              <circle cx="40" cy="80" r="4" fill="#2ea3f2" className="animate-pulse" />
              <circle cx="160" cy="80" r="4" fill="#2ea3f2" className="animate-pulse" />
              <circle cx="70" cy="50" r="3" fill="#2ea3f2" fillOpacity="0.6" />
              <circle cx="130" cy="50" r="3" fill="#2ea3f2" fillOpacity="0.6" />
              <circle cx="70" cy="110" r="3" fill="#2ea3f2" fillOpacity="0.6" />
              <circle cx="130" cy="110" r="3" fill="#2ea3f2" fillOpacity="0.6" />
              <circle cx="100" cy="30" r="5" fill="#ffffff" />
              <circle cx="100" cy="130" r="5" fill="#ffffff" />

              <motion.circle 
                r="3" fill="#ffffff"
                animate={{
                  cx: [70, 40, 70, 100],
                  cy: [50, 80, 110, 130]
                }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              />
              <motion.circle 
                r="3" fill="#ffffff"
                animate={{
                  cx: [130, 160, 130, 100],
                  cy: [50, 80, 110, 130]
                }}
                transition={{ repeat: Infinity, duration: 3, delay: 1.5, ease: "easeInOut" }}
              />
            </svg>
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-white/5 border border-white/10 rounded-full px-4 py-1 text-[9px] font-mono text-white/50 tracking-wider">
              COGNITIVE LOAD: 24% (OPTIMAL)
            </div>
          </div>
        );
      case 2:
        return (
          <div className="w-full h-full flex items-center justify-center p-6">
            <div className="w-full max-w-[260px] h-[150px] border border-dashed border-white/20 rounded-lg p-3 relative flex flex-col justify-between bg-white/[0.01]">
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#2ea3f2]" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#2ea3f2]" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#2ea3f2]" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#2ea3f2]" />
              
              <div className="h-6 border border-dashed border-white/20 rounded flex items-center px-2 justify-between">
                <div className="w-10 h-2 bg-white/10 rounded" />
                <div className="flex gap-2">
                  <div className="w-4 h-2 bg-white/5 rounded" />
                  <div className="w-4 h-2 bg-white/5 rounded" />
                </div>
              </div>

              <div className="flex-1 flex gap-3 my-3">
                <div className="w-2/3 border border-dashed border-[#2ea3f2]/30 rounded p-2 flex flex-col justify-between bg-[#2ea3f2]/5">
                  <div className="w-full h-3 bg-white/10 rounded" />
                  <div className="w-3/4 h-2 bg-white/5 rounded" />
                  <div className="w-12 h-3 bg-[#2ea3f2]/20 border border-[#2ea3f2]/40 rounded" />
                </div>
                <div className="w-1/3 border border-dashed border-white/20 rounded p-2 flex flex-col gap-2">
                  <div className="w-full h-6 bg-white/5 rounded" />
                  <div className="w-full h-2 bg-white/5 rounded" />
                </div>
              </div>

              <div className="h-4 border border-dashed border-white/20 rounded flex items-center px-2">
                <div className="w-1/3 h-1.5 bg-white/10 rounded" />
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="w-full h-full flex items-center justify-center p-6 relative">
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

            <div className="w-full max-w-[240px] bg-[#0c0c0d]/95 border border-[#2ea3f2]/80 rounded-xl p-4 relative shadow-[0_20px_40px_rgba(0,0,0,0.5)] z-10">
              <div className="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 bg-[#2ea3f2] border border-black" />
              <div className="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 bg-[#2ea3f2] border border-black" />
              <div className="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-[#2ea3f2] border border-black" />
              <div className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-[#2ea3f2] border border-black" />
              
              <div className="absolute -top-5 left-0 bg-[#ffe500] border border-black text-black text-[7px] font-mono font-black uppercase px-1.5 py-0.5 rounded-sm shadow-sm">
                Container_Card // 240x150
              </div>

              <div className="flex items-center gap-2.5 mb-4">
                <div className="flex items-center bg-black px-2.5 py-1 rounded border border-white/10 select-none">
                  <img 
                    src="/XR-logo.png" 
                    alt="XR Logo" 
                    className="h-3.5 w-auto object-contain select-none brightness-0 invert" 
                  />
                </div>
                <div>
                  <div className="w-16 h-2 bg-white/20 rounded" />
                  <div className="w-8 h-1.5 bg-white/10 rounded mt-1.5" />
                </div>
              </div>

              {/* Yellow component with solid black border */}
              <div className="h-10 border border-black rounded-lg bg-[#ffe500] p-2 flex items-center justify-between mb-3.5 shadow-sm text-black">
                <div className="flex flex-col gap-0.5">
                  <div className="w-14 h-2 bg-black/85 rounded" />
                  <div className="w-20 h-1.5 bg-black/60 rounded mt-1" />
                </div>
                <div className="w-7 h-5 bg-black text-[#ffe500] rounded-sm flex items-center justify-center text-[8px] font-mono font-black">
                  84%
                </div>
              </div>

              <motion.div 
                className="absolute z-30 pointer-events-none"
                animate={{
                  x: [180, 100, 150, 180],
                  y: [120, 80, 110, 120]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                  ease: "easeInOut"
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 drop-shadow-[0_2px_8px_rgba(46,163,242,0.5)]">
                  <path d="M4.5 3v15.2l4.4-4.2 4.4 7.6 2.2-1.3-4.4-7.6 6.1-.2L4.5 3Z" fill="#ffffff" stroke="#2ea3f2" strokeWidth="1.5" strokeLinejoin="miter" />
                </svg>
                {/* Yellow tag with black border */}
                <div className="absolute top-4 left-4 bg-[#ffe500] border border-black text-black text-[6px] font-mono font-bold px-1 rounded-sm uppercase shadow-sm">
                  DESIGNER
                </div>
              </motion.div>

              {/* Bottom yellow button with black border */}
              <div className="w-full py-1.5 bg-[#ffe500] border border-black text-black text-[8px] font-black rounded-lg text-center uppercase tracking-wider shadow-sm select-none">
                Preview Prototype
              </div>
            </div>

            <div className="absolute left-3 top-3 text-[7px] font-mono text-white/20">X: 104px</div>
            <div className="absolute right-3 bottom-3 text-[7px] font-mono text-white/20">Y: 820px</div>
          </div>
        );
      case 4:
        return (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 relative">
            <div className="w-full max-w-[220px] flex justify-between items-end gap-2.5 h-[90px] border-b border-white/10 pb-1 px-2">
              {[50, 70, 45, 95, 60, 110].map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col justify-end h-full relative group">
                  <motion.div 
                    className={`rounded-t ${
                      idx === 5 
                        ? 'bg-gradient-to-t from-[#2ea3f2] to-white shadow-[0_0_10px_rgba(46,163,242,0.4)]' 
                        : 'bg-white/10 group-hover:bg-[#2ea3f2]/40 transition-colors'
                    }`}
                    initial={{ height: 0 }}
                    animate={{ height: `${val}%` }}
                    transition={{ duration: 0.8, delay: idx * 0.08, ease: "easeOut" }}
                  />
                  {idx === 5 && (
                    <div className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 bg-[#2ea3f2] text-black font-mono font-black text-[8px] px-1 rounded">
                      +54%
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-4 mt-3.5 text-[9px] font-mono text-white/55">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                <span>Base (A)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#2ea3f2]" />
                <span>Optimized (B)</span>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="pt-4 pb-20 px-6 md:px-16 max-w-7xl mx-auto z-10 relative" id="process">
      <div className="border-t border-white/10 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center lg:text-left"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-white/50 font-bold block mb-3">How We Deliver</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-tight">
            Our Structured <span className="text-outline">Process</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch h-auto">
          {/* Left Column: Neuro-Simulator Visualizer */}
          <div className="h-[380px] lg:h-full">
            <div className="bg-black/25 border border-white/10 rounded-3xl p-6 relative overflow-hidden backdrop-blur-md h-full flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
              {/* Top Bar of the Visualizer Frame */}
              <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                  <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                  <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                </div>
                <span className="text-[9px] font-mono text-white/35 uppercase tracking-widest">
                  NEURO-SIMULATOR.v2
                </span>
              </div>

              {/* Dynamic Visualization Layer */}
              <div className="flex-1 flex items-center justify-center relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    {renderVisualizer(activeStep)}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Tracker Status */}
              <div className="border-t border-white/5 pt-3 mt-4 flex justify-between items-center text-[9px] font-mono text-white/40">
                <span>STATUS: <span className="text-[#2ea3f2] animate-pulse">ACTIVE</span></span>
                <span>STEP: 0{activeStep + 1} / 05</span>
              </div>
            </div>
          </div>

          {/* Right Column: Step Selector Cards */}
          <div className="flex flex-col gap-4 h-full">
            {steps.map((item, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => {
                    setActiveStep(idx);
                    setIsInteracted(true);
                  }}
                  onClick={() => {
                    setActiveStep(idx);
                    setIsInteracted(true);
                  }}
                  className={`flex-1 relative group rounded-2xl p-6 cursor-pointer transition-all duration-300 border flex flex-col justify-center min-h-0 ${
                    isActive 
                      ? 'bg-black/50 border-[#2ea3f2] shadow-[0_0_25px_rgba(46,163,242,0.1)]' 
                      : 'bg-black/25 border-white/20 hover:border-[#2ea3f2]/40 hover:bg-black/40'
                  }`}
                >
                  <div className="flex gap-5 items-start">
                    {/* Circle Icon Indicator */}
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isActive 
                        ? 'bg-[#2ea3f2]/10 border-[#2ea3f2] text-white' 
                        : 'bg-white/5 border-white/10 text-white/40 group-hover:text-white/70'
                    }`}>
                      {item.smallIcon}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1.5">
                        <h3 className={`text-base md:text-lg font-bold transition-colors duration-300 ${
                          isActive ? 'text-white' : 'text-white/60 group-hover:text-white'
                        }`}>
                          {item.title}
                        </h3>
                        <span className={`text-[10px] font-mono font-bold tracking-wider transition-colors duration-300 ${
                          isActive ? 'text-[#2ea3f2]' : 'text-white/20 group-hover:text-white/40'
                        }`}>
                          0{item.step}
                        </span>
                      </div>
                      <p className={`text-xs md:text-sm font-light leading-relaxed transition-colors duration-300 ${
                        isActive ? 'text-white/75' : 'text-white/45 group-hover:text-white/60'
                      }`}>
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Horizontal animated progress track inside the active card */}
                  {isActive && (
                    <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-[#2ea3f2] shadow-[0_0_8px_rgba(46,163,242,0.8)]"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 4.5, ease: "linear" }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
