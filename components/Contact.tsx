import React, { useRef, useState, useEffect } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';

export const Contact: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState<string>('');

  // Magnetic motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toISOString().split('T')[1].split('.')[0] + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate distance from center and apply a limit for subtle movement
    const distanceX = (e.clientX - centerX) * 0.15;
    const distanceY = (e.clientY - centerY) * 0.15;
    
    mouseX.set(distanceX);
    mouseY.set(distanceY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <footer 
      id="contact" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full py-48 px-8 bg-zinc-950/40 backdrop-blur-3xl border-t border-white/5 overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Background Technical Noise */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay">
        <div className="w-full h-full bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 flex flex-col items-center"
      >
        <span className="text-[8px] uppercase tracking-[0.8em] text-zinc-600 mb-8">
          TRANSMISSION_INITIATED_V.01
        </span>

        <a href="mailto:hello@noir.studio" className="group relative block cursor-none">
          {/* Chromatic Aberration Layers (Hover Effect) */}
          <motion.div 
            style={{ x, y }}
            className="relative"
          >
            {/* Cyan Layer */}
            <span className="absolute inset-0 text-cyan-500/0 group-hover:text-cyan-500/50 group-hover:-translate-x-1 group-hover:translate-y-0.5 transition-all duration-300 font-sans font-bold text-4xl md:text-8xl tracking-tighter uppercase blur-[1px]">
              hello@noir.studio
            </span>
            {/* Red Layer */}
            <span className="absolute inset-0 text-red-500/0 group-hover:text-red-500/50 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-all duration-300 font-sans font-bold text-4xl md:text-8xl tracking-tighter uppercase blur-[1px]">
              hello@noir.studio
            </span>
            {/* Main Text */}
            <span className="relative text-white group-hover:text-white/90 transition-colors duration-300 font-sans font-bold text-4xl md:text-8xl tracking-tighter uppercase">
              hello@noir.studio
            </span>
          </motion.div>

          {/* Magnetic Underline */}
          <motion.div 
            style={{ x, width: "100%" }}
            className="h-[1px] bg-white/20 mt-4 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-[0.16,1,0.3,1] origin-center" 
          />
        </a>

        <div className="mt-24 flex flex-col items-center gap-12">
          <div className="flex items-center gap-8 text-[8px] uppercase tracking-[0.5em] text-zinc-500">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500/50 animate-pulse" />
              <span>SYSTEM_STATUS: ONLINE</span>
            </div>
            <div className="w-[1px] h-4 bg-zinc-800" />
            <span>STUDIO_UTC: [{time}]</span>
          </div>

          <div className="flex flex-col items-center gap-4">
            <p className="text-[10px] uppercase tracking-[0.6em] text-zinc-500">
              &copy; 2024 NOIR STUDIO &bull; ARCHIVAL_RECORDS_RESERVED
            </p>
            <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
          </div>
        </div>
      </motion.div>

      {/* Decorative Edge Lines */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-[1px] bg-zinc-900" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-[1px] bg-zinc-900" />
    </footer>
  );
};

