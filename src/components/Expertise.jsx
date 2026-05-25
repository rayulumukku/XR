import React from 'react';
import { motion } from 'framer-motion';

export default function Expertise() {
  return (
    <section className="py-32 px-6 md:px-16 max-w-7xl mx-auto z-10 relative overflow-hidden" id="expertise">
      <div className="grid md:grid-cols-2 gap-16 md:gap-32">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">Our <br/><span className="text-outline">Expertise</span></h2>
          <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed">
            We don't just design interfaces; we architect human behavior. Our approach is deeply rooted in cognitive psychology and aesthetic mastery.
          </p>
        </motion.div>

        <div className="flex flex-col">
          {[
            { num: "01", title: "UI/UX Design", desc: "Crafting intuitive, immersive digital journeys that feel natural and delight users." },
            { num: "02", title: "Neuromarketing", desc: "Leveraging cognitive psychology, eye tracking, and behavior heuristics to drive engagement." },
            { num: "03", title: "Brand Identity", desc: "Building bold, memorable brand identities that command market attention." },
          ].map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group border-b border-white/10 py-10 relative cursor-pointer"
            >
              <div className="absolute inset-0 bg-white/5 scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-out z-0"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
                <span className="text-white/30 text-xl font-mono">{service.num}</span>
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-2 group-hover:pl-4 transition-all duration-300">{service.title}</h3>
                  <p className="text-white/50 font-light group-hover:pl-4 transition-all duration-300 delay-75">{service.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
