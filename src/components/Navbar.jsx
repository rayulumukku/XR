import React from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 p-8 flex justify-between items-center mix-blend-difference">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center bg-black px-4 py-2 rounded-md border border-white/15"
      >
        <img 
          src="/XR-logo.png" 
          alt="XR Vision Logo" 
          className="h-7 w-auto object-contain select-none" 
          style={{ filter: 'brightness(0) invert(1)' }}
        />
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="hidden md:flex gap-8 text-sm uppercase tracking-widest"
      >
        {['Expertise', 'Projects', 'Philosophy', 'Process', 'Contact'].map((item) => (
          <a 
            key={item}
            href={`#${item.toLowerCase()}`}
            className="hover:text-white/50 transition-colors"
          >
            {item}
          </a>
        ))}
      </motion.div>
    </nav>
  );
}
