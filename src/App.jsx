import React, { useState, useEffect } from 'react';
import { useScroll, useTransform, useSpring } from 'framer-motion';
import './index.css';

// Component Imports
import Navbar from './components/Navbar';
import VideoBackground from './components/VideoBackground';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Expertise from './components/Expertise';
import Projects from './components/Projects';
import Philosophy from './components/Philosophy';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

// Shared Motion Variants
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', damping: 22, stiffness: 100 }
  },
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Scroll animations values
  const bgOpacity = useSpring(useTransform(scrollYProgress, [0, 0.85, 0.95], [1, 1, 0]), { damping: 20, stiffness: 90 });

  // First-time visit auto-popup logic (exactly 5 seconds after page load)
  useEffect(() => {
    if (localStorage.getItem('xr_contact_submitted')) return;

    const timer = setTimeout(() => {
      setIsContactOpen(true);
    }, 7000); // 5 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans overflow-x-hidden relative">
      {/* Global Navigation header */}
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      {/* Immersive Awwwards-style Background Video Layer */}
      <VideoBackground scrollProgress={scrollYProgress} bgOpacity={bgOpacity} />

      {/* Landing page sections */}
      <Hero
        staggerContainer={staggerContainer}
        fadeUpVariant={fadeUpVariant}
      />

      <Stats />

      <Expertise />

      <Projects />

      <Philosophy />

      <Process />

      <Testimonials />

      <Footer onOpenContact={() => setIsContactOpen(true)} />

      {/* Contact Form Popup Modal */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
