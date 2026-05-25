import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="py-24 px-6 md:px-16 border-t border-white/10 bg-[#050505] z-10 relative" id="contact">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", duration: 1.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-[10vw] md:text-[7vw] font-black tracking-tighter uppercase mb-8 leading-none">
            Ready to <br/><span className="text-outline">Scale?</span>
          </h2>
          <button className="px-10 py-4 rounded-full bg-white text-black font-bold uppercase tracking-widest text-sm hover:scale-105 transition-transform duration-300">
            Start a Project
          </button>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-white/5 text-sm">
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4">Office</h4>
            <p className="text-white/50 leading-relaxed font-light">
              124 Creative Boulevard<br/>
              Suite 400<br/>
              San Francisco, CA 94107
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4">Contact</h4>
            <p className="text-white/50 leading-relaxed font-light">
              hello@xr-vision.agency<br/>
              +1 (415) 555-0199
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-4">Social</h4>
            <div className="flex flex-col gap-2 font-light">
              {['Twitter', 'LinkedIn', 'Instagram', 'Dribbble'].map((soc) => (
                <a key={soc} href="#" className="text-white/50 hover:text-white transition-colors">{soc}</a>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between">
            <div className="bg-black px-4 py-2 rounded-md border border-white/15 inline-block w-fit">
              <img 
                src="/XR-logo.png" 
                alt="XR Vision Logo" 
                className="h-5 w-auto object-contain select-none" 
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            </div>
            <p className="text-white/30 text-xs font-light mt-4">
              © {new Date().getFullYear()} XR Vision. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
