import React from 'react';

export const AuroraBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-void">
      {/* 
        CSS-based Aurora Effect 
        Using existing keyframes (aurora-1, aurora-2, aurora-3) from tailwind config.
        Colors are tuned to be deep and sophisticated (Noir theme).
      */}
      <div className="absolute inset-0 opacity-40 blur-[80px] md:blur-[100px] pointer-events-none mix-blend-screen">
        {/* Blob 1: Deep Blue/Indigo */}
        <div className="absolute top-[-10%] left-[-10%] w-[70vw] h-[70vw] bg-blue-900 rounded-full animate-aurora-1 opacity-50"></div>
        
        {/* Blob 2: Violet/Purple */}
        <div className="absolute top-[10%] right-[-10%] w-[60vw] h-[60vw] bg-purple-900 rounded-full animate-aurora-2 opacity-40"></div>
        
        {/* Blob 3: Accent Dark Cyan/Teal */}
        <div className="absolute bottom-[-20%] left-[20%] w-[80vw] h-[80vw] bg-indigo-950 rounded-full animate-aurora-3 opacity-50"></div>
      </div>

      {/* Noise Texture for filmic grain */}
      <div className="absolute inset-0 bg-noise opacity-[0.04] pointer-events-none z-10 mix-blend-overlay"></div>
      
      {/* Strong Vignette to focus attention on center content and improve text readability */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_95%)] pointer-events-none z-10"></div>
    </div>
  );
};