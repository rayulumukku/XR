import React from 'react';
import { motion } from 'framer-motion';

export default function Process() {
  return (
    <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto z-10 relative" id="process">
      <div className="border-t border-white/10 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-sm uppercase tracking-[0.2em] text-white/50 mb-3">How We Deliver</h2>
          <p className="text-4xl md:text-6xl font-bold tracking-tighter">
            Our Structured <span className="text-outline">Process</span>
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 transform md:-translate-x-1/2 z-0"></div>

          {[
            { 
              step: "01", 
              title: "Discovery & Demographics", 
              desc: "Analyzing user behavior trends and diagnosing visual hurdles in existing platforms." 
            },
            { 
              step: "02", 
              title: "Neuromarketing Audit", 
              desc: "Evaluating the layout against cognitive load guidelines and attention mapping standards." 
            },
            { 
              step: "03", 
              title: "Structural Wireframing", 
              desc: "Drafting the interface hierarchy with focus on readability patterns and scrolling flows." 
            },
            { 
              step: "04", 
              title: "High-Fidelity UI Design", 
              desc: "Crafting beautiful layouts, sleek animations, and immersive dark modes that match the brand." 
            },
            { 
              step: "05", 
              title: "Validation & Refinement", 
              desc: "A/B testing critical segments and utilizing live analytics to polish user interactions." 
            }
          ].map((item, idx) => (
            <div 
              key={idx}
              className={`relative flex flex-col md:flex-row items-start md:items-center mb-16 md:mb-24 z-10 ${
                idx % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="absolute left-4 md:left-1/2 w-3.5 h-3.5 rounded-full bg-white border-4 border-black transform -translate-x-[6px] md:-translate-x-1/2"></div>
              
              <div className="hidden md:block w-1/2"></div>

              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="pl-12 md:pl-0 md:w-1/2 md:px-12"
              >
                <div className="glow-card p-6 md:p-8 rounded-xl max-w-xl">
                  <span className="text-3xl font-mono text-white/30 block mb-2">{item.step}</span>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-sm text-white/60 font-light leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
