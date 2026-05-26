import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

function Counter({ value, duration = 1.8 }) {
  const [count, setCount] = useState('');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    const numMatch = value.match(/\d+/);
    if (!numMatch) {
      setCount(value);
      return;
    }
    const prefix = value.substring(0, numMatch.index);
    const suffix = value.substring(numMatch.index + numMatch[0].length);
    
    if (!isInView) {
      setCount(`${prefix}0${suffix}`);
      return;
    }

    const target = parseInt(numMatch[0], 10);
    const start = 0;
    const startTime = performance.now();

    function updateCount(now) {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing: easeOutQuad
      const easedProgress = progress * (2 - progress);
      const currentVal = Math.floor(start + easedProgress * (target - start));
      
      setCount(`${prefix}${currentVal}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(value);
      }
    }

    requestAnimationFrame(updateCount);
  }, [value, isInView, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function Stats() {
  const [activeTab, setActiveTab] = useState('Strategy');

  const tabContent = {
    Strategy: {
      title: "Setting the Path",
      desc: "Aligning your business goals with market realities through rigorous research and positioning."
    },
    Design: {
      title: "Designing the Vision",
      desc: "Creating jaw-dropping, high-converting digital assets that captivate users and establish authority."
    },
    Dev: {
      title: "Developing the Platform",
      desc: "Building lightning-fast, secure, and scalable web solutions optimized for search engines and user experience."
    },
    Market: {
      title: "Marketing the Growth",
      desc: "Deploying psychological triggers, precise targeting, and data analytics to maximize conversion rates and brand value."
    }
  };

  const steps = [
    { num: "01", title: "Research & Audit", desc: "We analyze your market position." },
    { num: "02", title: "Content Strategy", desc: "Planning the narrative." },
    { num: "03", title: "Campaign Execution", desc: "Launching with precision." },
    { num: "04", title: "Performance Analysis", desc: "Optimizing for ROI." }
  ];

  return (
    <section className="py-12 px-6 md:px-16 max-w-7xl mx-auto z-10 relative overflow-hidden" id="stats">
      {/* Numbers Section */}
      <div className="border-t border-white/10 pt-10 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-10"
        >
          <h2 className="text-sm uppercase tracking-[0.2em] text-white/50 mb-3">Proven Results</h2>
          <p className="text-4xl md:text-6xl font-bold tracking-tighter">
            By The <span className="text-outline">Numbers</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {[
            { num: "+45%", label: "Conversion Rate Increase", desc: "Average improvement across our product launches." },
            { num: "12M+", label: "Active Users Engaged", desc: "Interacting daily with interfaces we designed." },
            { num: "98%", label: "Client Retention Rate", desc: "Long-term relationships built on measurable success." },
            { num: "14+", label: "Design Awards & Honors", desc: "Recognized internationally for aesthetic excellence." }
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glow-card p-6 md:p-8 rounded-xl flex flex-col justify-between"
            >
              <div className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-white font-mono">
                <Counter value={stat.num} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white/90 mb-1">{stat.label}</h3>
                <p className="text-xs text-white/50 leading-relaxed font-light">{stat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* New Section: From Strategy to Outcomes */}
      <div className="border-t border-white/10 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column: Title & Tab Interactive block */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-xs uppercase tracking-[0.25em] text-white/50 font-bold block mb-3">
                From Strategy to Outcomes
              </span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-4 leading-tight">
                Our Proven Approach <br/><span className="text-outline">Ensures Success</span>
              </h2>
              <p className="text-base md:text-lg text-white/60 font-light leading-relaxed max-w-xl mb-8">
                We don't just execute; we strategize. Our 4-step framework guarantees measurable impact and sustainable growth.
              </p>
            </motion.div>

            {/* Interactive Tabs Selector */}
            <div className="flex flex-wrap gap-2 md:gap-3 mb-6">
              {Object.keys(tabContent).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold uppercase tracking-wider transition-all duration-300 border ${
                    activeTab === tab 
                      ? 'bg-white text-black border-white' 
                      : 'bg-transparent text-white/60 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Display Panel */}
            <div className="min-h-[140px] bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <h4 className="text-lg md:text-xl font-bold mb-2 text-white">
                    {tabContent[activeTab].title}
                  </h4>
                  <p className="text-sm text-white/50 leading-relaxed font-light">
                    {tabContent[activeTab].desc}
                  </p>
                </motion.div>
              </AnimatePresence>
              {/* Subtle background abstract element */}
              <div className="absolute right-0 bottom-0 w-24 h-24 bg-white/5 blur-2xl rounded-full pointer-events-none"></div>
            </div>
          </div>
        </div>

        {/* Right Column: 4-Step Process Vertical Cards */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glow-card p-6 md:p-8 rounded-2xl flex gap-6 items-start hover:border-white/20 hover:bg-white/5"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 shrink-0 font-mono text-base font-bold text-white/80">
                {step.num}
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2 text-white">{step.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed font-light">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
