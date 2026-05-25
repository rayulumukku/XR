import React from 'react';
import { motion, useTransform } from 'framer-motion';

const MegaphoneIcon = () => (
  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-cyan-500/15 drop-shadow-[0_0_20px_rgba(6,182,212,0.1)]">
    <path d="M11 5L6 9H2v6h4l5 4V5z" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" strokeLinecap="round"/>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" strokeLinecap="round"/>
  </svg>
);

const TargetIcon = () => (
  <svg width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-purple-500/15 drop-shadow-[0_0_20px_rgba(168,85,247,0.1)]">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

const SearchIcon = () => (
  <svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-pink-500/15 drop-shadow-[0_0_20px_rgba(236,72,153,0.1)]">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const MailIcon = () => (
  <svg width="75" height="75" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-blue-500/15 drop-shadow-[0_0_20px_rgba(59,130,246,0.1)]">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const ChartIcon = () => (
  <svg width="85" height="85" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-emerald-500/15 drop-shadow-[0_0_20px_rgba(16,185,129,0.1)]">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const BellIcon = () => (
  <svg width="65" height="65" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-yellow-500/15 drop-shadow-[0_0_20px_rgba(234,179,8,0.1)]">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

export default function MarketingIconsBg({ scrollProgress, bgOpacity }) {
  // Map scroll progress to float offsets for down-the-screen movement
  const y1 = useTransform(scrollProgress, [0, 1], [-100, 1200]);
  const y2 = useTransform(scrollProgress, [0, 1], [-200, 1400]);
  const y3 = useTransform(scrollProgress, [0, 1], [900, -200]);
  const y4 = useTransform(scrollProgress, [0, 1], [-50, 1300]);
  const y5 = useTransform(scrollProgress, [0, 1], [300, 1500]);
  const y6 = useTransform(scrollProgress, [0, 1], [-150, 1100]);

  // Rotations
  const r1 = useTransform(scrollProgress, [0, 1], [0, 360]);
  const r2 = useTransform(scrollProgress, [0, 1], [45, -315]);
  const r3 = useTransform(scrollProgress, [0, 1], [0, -180]);
  const r4 = useTransform(scrollProgress, [0, 1], [90, 450]);

  return (
    <motion.div style={{ opacity: bgOpacity }} className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Megaphone */}
      <motion.div style={{ y: y1, rotate: r1 }} className="absolute top-[10%] left-[8vw]">
        <MegaphoneIcon />
      </motion.div>

      {/* Target */}
      <motion.div style={{ y: y2, rotate: r2 }} className="absolute top-[30%] right-[10vw]">
        <TargetIcon />
      </motion.div>

      {/* SEO Search */}
      <motion.div style={{ y: y3, rotate: r3 }} className="absolute top-[50%] left-[12vw]">
        <SearchIcon />
      </motion.div>

      {/* Mail Envelope */}
      <motion.div style={{ y: y4, rotate: r4 }} className="absolute top-[20%] right-[30vw]">
        <MailIcon />
      </motion.div>

      {/* Analytics Chart */}
      <motion.div style={{ y: y5, rotate: r1 }} className="absolute top-[65%] right-[8vw]">
        <ChartIcon />
      </motion.div>

      {/* Notification Bell */}
      <motion.div style={{ y: y6, rotate: r2 }} className="absolute top-[80%] left-[25vw]">
        <BellIcon />
      </motion.div>
    </motion.div>
  );
}
