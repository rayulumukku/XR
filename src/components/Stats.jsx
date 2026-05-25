import React from 'react';
import { motion } from 'framer-motion';

export default function Stats() {
  return (
    <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto z-10 relative overflow-hidden" id="stats">
      <div className="border-t border-white/10 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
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
              <div className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-white">{stat.num}</div>
              <div>
                <h3 className="text-sm font-semibold text-white/90 mb-1">{stat.label}</h3>
                <p className="text-xs text-white/50 leading-relaxed font-light">{stat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
