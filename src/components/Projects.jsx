import React from 'react';
import { motion } from 'framer-motion';

export default function Projects() {
  return (
    <section className="pt-0 pb-12 px-6 md:px-16 max-w-7xl mx-auto z-10 relative overflow-hidden" id="projects">
      <div className="border-t border-white/10 pt-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10"
        >
          <div>
            <h2 className="text-sm uppercase tracking-[0.2em] text-white/50 mb-3">Selected Projects</h2>
            <p className="text-4xl md:text-6xl font-bold tracking-tighter">
              Featured <span className="text-outline">Products</span>
            </p>
          </div>
          <p className="text-white/50 font-light max-w-sm mt-4 md:mt-0">
            A curated look at digital interfaces that blend scientific psychology with premium visual design.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              title: "Aether Workspace", 
              category: "Spatial XR / UI", 
              desc: "An immersive spatial operating system designed for next-generation virtual environments."
            },
            { 
              title: "Velo Finance", 
              category: "Web App / FinTech", 
              desc: "A minimalist dashboard that visualizes high-frequency market trends with near-zero cognitive load."
            },
            { 
              title: "Neural Shop", 
              category: "E-Commerce / AI", 
              desc: "An online shopping experience optimized dynamically via neural attention heatmaps."
            }
          ].map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className="glow-card group rounded-xl p-8 flex flex-col justify-between min-h-[380px] hover:-translate-y-2"
            >
              <div>
                <span className="text-xs uppercase tracking-widest text-white/40 border border-white/10 px-3 py-1 rounded-full bg-white/5">
                  {project.category}
                </span>
                <h3 className="text-3xl font-bold tracking-tight mt-8 mb-4 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed font-light">
                  {project.desc}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-white/30 group-hover:text-white transition-colors duration-300">
                View Case Study 
                <span className="inline-block transform translate-x-0 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
