import React from 'react';
import { motion } from 'framer-motion';

export default function Footer({ onOpenContact }) {
  return (
    <footer className="py-12 px-6 md:px-16 border-t border-white/10 bg-[#050505] z-10 relative" id="contact">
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
          <button 
            onClick={onOpenContact}
            className="px-10 py-4 rounded-full bg-white text-black font-bold uppercase tracking-widest text-sm hover:scale-105 transition-transform duration-300"
          >
            Start a Project
          </button>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pt-16 border-t border-white/5 text-sm">
          {/* Brand & Tagline */}
          <div className="sm:col-span-1 lg:col-span-4 flex flex-col gap-4">
            <div className="bg-black px-4 py-2 rounded-md border border-white/15 inline-block w-fit select-none">
              <img 
                src="/XR-logo.png" 
                alt="XR Logo" 
                className="h-8 md:h-9 w-auto object-contain select-none" 
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            </div>
            <p className="text-base md:text-lg text-white/65 leading-relaxed font-light max-w-sm">
              The go-to agency for businesses looking to dominate the digital landscape through immersion, strategy, and innovation.
            </p>
          </div>

          {/* Services Column */}
          <div className="sm:col-span-1 lg:col-span-3">
            <h4 className="font-bold text-white uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2 text-white/50 font-light">
              {[
                "Marketing Automation",
                "Content Marketing",
                "Social Media Optimization",
                "WhatsApp Marketing",
                "Social Media Marketing",
                "Website Development",
                "App Development",
                "Search Engine Optimization",
                "Video Production",
                "Search Engine Marketing",
                "UI/UX Design",
                "Brand Management"
              ].map((service) => (
                <li key={service} className="hover:text-white transition-colors duration-200">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="sm:col-span-1 lg:col-span-2">
            <h4 className="font-bold text-white uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2 text-white/50 font-light">
              {[
                "About Us",
                "Blog",
                "Careers",
                "Contact",
                "Privacy Policy",
                "Refund Policy",
                "Terms of Service"
              ].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-white transition-colors duration-200">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="sm:col-span-1 lg:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <h4 className="font-bold text-white uppercase tracking-wider mb-4">Contact</h4>
              <p className="text-white/50 leading-relaxed font-light mb-3">
                Kphb, Hyderabad
              </p>
              <p className="text-white/50 leading-relaxed font-light mb-1">
                <a href="tel:7075545960" className="hover:text-white transition-colors duration-200">7075545960</a>
              </p>
              <p className="text-white/50 leading-relaxed font-light">
                <a href="mailto:business8281@gmail.com" className="hover:text-white transition-colors duration-200">business8281@gmail.com</a>
              </p>
            </div>
            
            <p className="text-white/30 text-xs font-light">
              © {new Date().getFullYear()} XR Marketing. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
