import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onOpenContact }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleScrollToContact = (e) => {
    e.preventDefault();
    setIsOpen(false);
    if (onOpenContact) {
      onOpenContact();
    } else {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleMobileLinkClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed top-6 left-0 right-0 z-50 px-4 md:px-8 flex justify-center">
      <motion.nav 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-6xl bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl rounded-[32px] px-4 py-2.5 flex items-center justify-between relative"
      >
        {/* Left: Logo container */}
        <div className="flex items-center bg-black px-4 py-2 rounded-full border border-white/15 select-none">
          <img 
            src="/XR-logo.png" 
            alt="XR Vision Logo" 
            className="h-6 md:h-7 w-auto object-contain select-none" 
            style={{ filter: 'brightness(0) invert(1)' }}
          />
        </div>

        {/* Center: Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          {['Services', 'Projects', 'Philosophy', 'Process'].map((item) => (
            <a 
              key={item}
              href={`#${item === 'Services' ? 'expertise' : item.toLowerCase()}`}
              className="text-white/80 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right: CTA Button (Desktop) & Hamburger Icon (Mobile) */}
        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={handleScrollToContact}
              className="bg-white hover:bg-white/90 text-black font-bold text-xs md:text-sm uppercase tracking-widest px-6 py-2.5 rounded-full transition-all duration-300 inline-block text-center hover:scale-105"
            >
              Get in Touch
            </a>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              {isOpen ? (
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-[110%] left-0 right-0 bg-[#0c0c0d]/95 backdrop-blur-lg border border-white/10 rounded-2xl p-6 flex flex-col gap-6 md:hidden z-40 shadow-2xl"
            >
              <div className="flex flex-col gap-4 text-center">
                {['Services', 'Projects', 'Philosophy', 'Process'].map((item) => (
                  <a 
                    key={item}
                    href={`#${item === 'Services' ? 'expertise' : item.toLowerCase()}`}
                    onClick={(e) => handleMobileLinkClick(e, item === 'Services' ? 'expertise' : item.toLowerCase())}
                    className="text-white/70 hover:text-white text-base py-2 border-b border-white/5 transition-colors font-medium"
                  >
                    {item}
                  </a>
                ))}
              </div>
              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="w-full bg-white hover:bg-white/90 text-black font-bold text-sm uppercase tracking-widest py-3 rounded-xl transition-all text-center inline-block"
              >
                Get in Touch
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
