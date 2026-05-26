import React from 'react';
import { motion } from 'framer-motion';

export default function Testimonials() {
  return (
    <section className="py-12 px-6 md:px-16 max-w-7xl mx-auto z-10 relative" id="testimonials">
      <div className="border-t border-white/10 pt-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-sm uppercase tracking-[0.2em] text-white/50 mb-3">Client Success</h2>
          <p className="text-4xl md:text-6xl font-bold tracking-tighter">
            Trusted By <span className="text-outline">Leaders</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              quote: "XR Vision completely transformed our product platform. Our conversion rates shot up by 45% within three weeks of launching the new design.",
              author: "Sarah Jenkins",
              role: "Product Director at Aether Systems"
            },
            {
              quote: "Their neuromarketing audit was an eye-opener. They showed us exactly why users were leaving our pricing page and how to redesign it.",
              author: "Marcus Thorne",
              role: "CEO at Neural Shop"
            },
            {
              quote: "They combine unmatched aesthetic sense with rigorous psychological metrics. The result is a stunning dashboard that our traders love.",
              author: "Elena Rostova",
              role: "Creative Lead at Velo Finance"
            }
          ].map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-8 border border-white/5 bg-white/[0.01] rounded-xl flex flex-col justify-between"
            >
              <div className="text-5xl font-serif text-white/10 mb-6 leading-none">“</div>
              <p className="text-white/70 font-light leading-relaxed mb-8 italic">
                {t.quote}
              </p>
              <div>
                <h4 className="text-white font-bold">{t.author}</h4>
                <p className="text-xs text-white/40 mt-1">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
