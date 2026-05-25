import React from 'react';

export default function ViewportFrame() {
  return (
    <div className="fixed inset-5 border border-white/10 z-45 pointer-events-none hidden md:block">
      {/* Corner Brackets */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white/30 -mt-[1.5px] -ml-[1.5px]"></div>
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-white/30 -mt-[1.5px] -mr-[1.5px]"></div>
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-white/30 -mb-[1.5px] -ml-[1.5px]"></div>
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white/30 -mb-[1.5px] -mr-[1.5px]"></div>
      
      {/* Viewport Tech Labels */}
      <div className="absolute top-2 left-4 text-[8px] font-mono text-white/30 tracking-widest">XRVISION // GLOBAL CAMPAIGN LAYER</div>
      <div className="absolute top-2 right-4 text-[8px] font-mono text-white/30 tracking-widest animate-pulse">STATUS: OPTIMIZED</div>
      <div className="absolute bottom-2 left-4 text-[8px] font-mono text-white/30 tracking-widest">DIGITAL.MARKETING.FRAME.v4</div>
      <div className="absolute bottom-2 right-4 text-[8px] font-mono text-white/30 tracking-widest">SCALE // 1.0</div>
    </div>
  );
}
