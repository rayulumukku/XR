import React from 'react';
import { motion } from 'framer-motion';

export default function Philosophy() {
  return (
    <section className="pt-16 pb-4 px-6 md:px-16 max-w-7xl mx-auto z-10 relative overflow-hidden" id="philosophy">
      <div className="border-t border-white/10 pt-10">
        <div className="grid md:grid-cols-3 gap-16 md:gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-1"
          >
            <h2 className="text-sm uppercase tracking-[0.2em] text-white/50 mb-3">Our Core Philosophy</h2>
            <p className="text-4xl md:text-5xl font-black tracking-tighter mb-6 leading-tight">
              Design <br/>
              Meets <span className="text-outline">Science</span>
            </p>
            <p className="text-white/60 font-light leading-relaxed mb-6">
              Every layout decision we make is backed by human neuroscience. We don't guess where users look; we guide them.
            </p>
          </motion.div>

          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {[
              { 
                title: "Attention Mapping", 
                desc: "Predicting exactly where users focus their eyes in the first critical three seconds using advanced visual saliency algorithms." 
              },
              { 
                title: "Cognitive Load Balancing", 
                desc: "Arranging complex dashboard datasets into logical structures that reduce mental processing efforts, increasing user delight." 
              },
              { 
                title: "Emotional Resonance", 
                desc: "Leveraging curated color psychology, precise spatial layouts, and typography weights to evoke targeted behavioral actions." 
              },
              { 
                title: "Friction Optimization", 
                desc: "Locating psychological hurdles in checkout flows and user onboarding to systematically smooth out high-dropoff steps." 
              }
            ].map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-6 md:p-8 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/5 transition-all duration-300"
              >
                <h3 className="text-xl font-bold mb-3">{pillar.title}</h3>
                <p className="text-sm text-white/55 font-light leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
