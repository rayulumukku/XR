import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function VideoBackground({ scrollProgress, bgOpacity }) {
  const [currentFrameUrl, setCurrentFrameUrl] = useState('');

  useEffect(() => {
    // Preload all 300 images to prevent any white flashes or loading lag while scrolling
    const preloadedImages = [];
    
    for (let i = 1; i <= 300; i++) {
      const img = new Image();
      // Use Vite-compatible dynamic URL resolution
      img.src = new URL(`../assets/ezgif-frame-${String(i).padStart(3, '0')}.jpg`, import.meta.url).href;
      preloadedImages.push(img);
    }

    // Set the initial frame (frame 1)
    if (preloadedImages[0]) {
      setCurrentFrameUrl(preloadedImages[0].src);
    }

    // Subscribe to Framer Motion scroll progression changes
    const unsubscribe = scrollProgress.on('change', (latest) => {
      // Map scroll progress [0, 1] to frame index [1, 300]
      const frameIndex = Math.min(300, Math.max(1, Math.floor(latest * 299) + 1));
      if (preloadedImages[frameIndex - 1]) {
        setCurrentFrameUrl(preloadedImages[frameIndex - 1].src);
      }
    });

    return () => unsubscribe();
  }, [scrollProgress]);

  return (
    <motion.div 
      style={{ opacity: bgOpacity }} 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-black"
    >
      {currentFrameUrl && (
        <img
          src={currentFrameUrl}
          alt=""
          className="w-full h-full object-cover select-none"
        />
      )}
    </motion.div>
  );
}
