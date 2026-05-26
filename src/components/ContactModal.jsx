import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Marketing Automation',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      localStorage.setItem('xr_contact_submitted', 'true');
    }, 800);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      projectType: 'Marketing Automation',
      message: ''
    });
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Dark overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg bg-[#0c0c0d] border border-white/10 rounded-3xl p-6 md:p-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] z-10 overflow-hidden"
          >
            {/* Ambient Background Glow */}
            <div className="absolute -right-16 -top-16 w-36 h-36 bg-[#2ea3f2]/10 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 w-36 h-36 bg-[#ffe500]/5 blur-3xl rounded-full pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-white/50 hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/5 hover:border-white/10"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {!isSubmitted ? (
              <div>
                <div className="mb-6">
                  <span className="text-[10px] font-mono text-[#2ea3f2] uppercase tracking-[0.2em] font-bold block mb-1">
                    Get in Touch
                  </span>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white leading-none">
                    Start Your <span className="text-outline">Growth</span>
                  </h3>
                  <p className="text-xs text-white/50 leading-relaxed font-light mt-2">
                    Enter your details below to schedule a neuromarketing assessment for your digital platforms.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name Input */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 focus:border-[#2ea3f2] rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-colors"
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full bg-white/5 border border-white/10 focus:border-[#2ea3f2] rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-colors"
                    />
                  </div>

                  {/* Dropdown Project Type */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1.5">
                      Select Service
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-[#0c0c0d] border border-white/10 focus:border-[#2ea3f2] rounded-xl px-4 py-3 text-sm text-white outline-none transition-colors appearance-none cursor-pointer"
                    >
                      <option value="Marketing Automation">Marketing Automation</option>
                      <option value="Social Media Optimization">Social Media Optimization</option>
                      <option value="Social Media Marketing">Social Media Marketing</option>
                      <option value="App Development">App Development</option>
                      <option value="Video Production">Video Production</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                      <option value="Content Marketing">Content Marketing</option>
                      <option value="WhatsApp Marketing">WhatsApp Marketing</option>
                      <option value="Website Development">Website Development</option>
                      <option value="Search Engine Optimization">Search Engine Optimization</option>
                      <option value="Search Engine Marketing">Search Engine Marketing</option>
                      <option value="Brand Management">Brand Management</option>
                    </select>
                  </div>

                  {/* Message Textarea */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1.5">
                      Project Details
                    </label>
                    <textarea
                      rows="3"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your goals or current conversion friction..."
                      className="w-full bg-white/5 border border-white/10 focus:border-[#2ea3f2] rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-white hover:bg-white/95 text-black font-bold uppercase tracking-widest text-xs rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] mt-2 shadow-lg shadow-white/5 cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 bg-[#2ea3f2]/10 border border-[#2ea3f2]/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#2ea3f2" strokeWidth="2.5" className="w-8 h-8">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tight text-white mb-2">
                  Message Transmitted
                </h3>
                <p className="text-sm text-white/50 font-light max-w-sm mx-auto leading-relaxed mb-8">
                  Thank you, <span className="text-white font-medium">{formData.name}</span>. Our neuromarketing strategy team will review your project and get back to you shortly.
                </p>
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                >
                  Close Window
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
