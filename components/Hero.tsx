
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import Aurora from './Aurora';
import { SnowParticles } from './SnowParticles';

export const Hero: React.FC = () => {
  const [showSnow, setShowSnow] = useState(true);
  const [time, setTime] = useState<string>('');
  const { scrollY } = useScroll();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const utc = now.toISOString().split('T')[1].split('.')[0] + ' UTC';
      setTime(utc);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Mouse tracking for 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out the motion
  const springConfig = { damping: 20, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), springConfig);

  // Different intensities for internal parallax
  const rotateXInner = useSpring(useTransform(mouseY, [0, 1], [8, -8]), springConfig);
  const rotateYInner = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set(clientX / innerWidth);
    mouseY.set(clientY / innerHeight);
  };

  // Parallax effects
  const yDigital = useTransform(scrollY, [0, 500], [0, 200]);
  const yAlchemy = useTransform(scrollY, [0, 500], [0, 100]);

  // Scroll transformations for "Void Zoom"
  const scaleAlchemy = useTransform(scrollY, [0, 400], [1, 1.25]);
  const opacityAlchemy = useTransform(scrollY, [0, 400], [1, 0]);
  const bgBlur = useTransform(scrollY, [0, 500], ["blur(100px)", "blur(160px)"]);

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden bg-void pt-32 md:pt-24 px-6 md:px-0"
      style={{ perspective: "1000px" }}
    >
      {/* Dynamic Background Layer */}
      <AnimatePresence mode="wait">
        <motion.div key="aurora-bg" exit={{ opacity: 0 }} className="absolute inset-0 z-0">
          <Aurora
            colorStops={["#3A29FF", "#FF94B4", "#FF3232"]}
            blend={0.5}
            amplitude={1.0}
            speed={0.5}
          />
        </motion.div>
      </AnimatePresence>

      {/* Glassmorphism Layer - On top of Aurora, below particles and content */}
      <motion.div 
        style={{ backdropFilter: bgBlur }}
        className="absolute inset-0 z-10 bg-black/10 pointer-events-none" 
      />
      
      {/* Film Grain Overlay */}
      <div className="pointer-events-none absolute inset-0 z-45 overflow-hidden opacity-[0.025]">
        <motion.div 
          animate={{
            x: ["0%", "-5%", "5%", "-2%", "2%", "0%"],
            y: ["0%", "2%", "-2%", "5%", "-5%", "0%"],
          }}
          transition={{
            duration: 0.2,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -inset-[100%] w-[300%] h-[300%]"
        >
          <svg className="w-full h-full opacity-30">
            <filter id="noise">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.80"
                numOctaves="4"
                stitchTiles="stitch"
              />
            </filter>
            <rect width="100%" height="100%" filter="url(#noise)" />
          </svg>
        </motion.div>
      </div>

      {/* Conditional Snow Effect */}
      <AnimatePresence>
        {showSnow && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-40 pointer-events-none"
          >
            <SnowParticles />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        style={{ 
          rotateX, 
          rotateY,
          transformStyle: "preserve-3d"
        }}
        className="z-30 text-center text-white relative"
      >
        <motion.div 
          style={{ 
            y: yDigital,
            rotateX: rotateXInner,
            rotateY: rotateYInner,
            transformStyle: "preserve-3d"
          }}
        >
          <div className="overflow-hidden py-2 -my-2" style={{ transformStyle: "preserve-3d", transform: "translateZ(50px)" }}>
            <motion.h1 
              initial={{ y: "100%", filter: "blur(20px)", opacity: 0 }}
              animate={{ y: 0, filter: "blur(0px)", opacity: 0.8 }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="font-serif italic text-5xl md:text-9xl leading-none"
            >
              Digital
            </motion.h1>
          </div>
        </motion.div>
        
        <motion.div 
          style={{ 
            y: yAlchemy,
            scale: scaleAlchemy,
            opacity: opacityAlchemy,
            rotateX,
            rotateY,
            transformStyle: "preserve-3d"
          }}
        >
          <div className="overflow-hidden py-2 -my-2" style={{ transformStyle: "preserve-3d", transform: "translateZ(30px)" }}>
            <motion.h1 
              initial={{ y: "100%", filter: "blur(20px)", opacity: 0 }}
              animate={{ y: 0, filter: "blur(0px)", opacity: 1 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
              className="font-sans font-bold text-[14vw] md:text-[14vw] leading-[0.85] tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600"
            >
              Alchemy
            </motion.h1>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1.1 }}
          className="mt-8 md:mt-12 flex flex-col items-center"
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="mb-8 md:mb-10 flex flex-col items-center gap-2"
          >
            <p className="text-[8px] md:text-xs uppercase tracking-[0.4em] md:tracking-[0.6em] text-zinc-500 text-center max-w-[280px] md:max-w-none">
              Sculpting light into <span className="text-white italic font-serif lowercase tracking-wider">digital</span> emotion
            </p>
            <div className="flex items-center gap-4 mt-2">
              <div className="w-8 md:w-12 h-[1px] bg-gradient-to-r from-transparent to-zinc-800" />
              <div className="w-1 h-1 rounded-full bg-white/20" />
              <div className="w-8 md:w-12 h-[1px] bg-gradient-to-l from-transparent to-zinc-800" />
            </div>
          </motion.div>

          <p className="text-[10px] md:text-base font-sans tracking-[0.3em] uppercase text-zinc-400">
            Motion Direction & Interaction Design
          </p>
          <div className="w-[1px] h-16 md:h-24 bg-gradient-to-b from-zinc-500 to-transparent mt-6 md:mt-8"></div>
        </motion.div>
      </motion.div>

      {/* Branded Edge Elements */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.5 }}
        className="absolute inset-0 z-50 pointer-events-none p-6 md:p-12 flex justify-between items-center text-zinc-600 font-sans text-[8px] uppercase tracking-[0.5em]"
      >
        {/* Left-Center - Coordinates (Hidden on small mobile) */}
        <div className="hidden sm:flex flex-col items-center gap-8">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent to-zinc-800" />
          <p className="rotate-180 whitespace-nowrap" style={{ writingMode: 'vertical-rl' }}>
            LOC: 52.5° N
          </p>
          <div className="w-[1px] h-16 bg-gradient-to-t from-transparent to-zinc-800" />
        </div>

        {/* Right-Center - System Status (Hidden on small mobile) */}
        <div className="hidden sm:flex flex-col items-center gap-8">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent to-zinc-800" />
          <p className="whitespace-nowrap" style={{ writingMode: 'vertical-rl' }}>
            SYS: V.01
          </p>
          <div className="w-[1px] h-16 bg-gradient-to-t from-transparent to-zinc-800" />
        </div>

        {/* Bottom Left - Clock */}
        <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 flex items-center gap-4">
          <div className="w-2 h-[1px] bg-zinc-800" />
          <p className="text-[7px] md:text-[8px]">CLOCK: [{time}]</p>
        </div>

        {/* Bottom Right - Particle System (Aligned with Clock) */}
        <div className="absolute bottom-6 right-6 md:bottom-12 md:right-12 pointer-events-auto">
          <button 
            onClick={() => setShowSnow(!showSnow)}
            className="group flex items-center gap-4 md:gap-6"
          >
            <p className="hidden md:block text-[7px] uppercase tracking-[0.4em] text-zinc-500">
              PARTICLES_SYSTEM
            </p>
            <div className="flex items-center gap-2 md:gap-3">
              <span className={`text-[6px] md:text-[7px] tracking-widest transition-colors duration-500 ${showSnow ? 'text-white' : 'text-zinc-800'}`}>ON</span>
              <div className="w-6 md:w-8 h-[1px] bg-zinc-800 relative">
                <motion.div 
                  animate={{ x: showSnow ? 0 : (window.innerWidth < 768 ? 20 : 28) }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-[-1.5px] left-0 w-1 h-1 bg-white"
                />
              </div>
              <span className={`text-[6px] md:text-[7px] tracking-widest transition-colors duration-500 ${!showSnow ? 'text-white' : 'text-zinc-800'}`}>OFF</span>
            </div>
            <div className="relative w-4 h-4 md:w-5 md:h-5 border border-white/10 flex items-center justify-center transition-colors duration-500 group-hover:border-white/30">
              <motion.div 
                animate={{ rotate: showSnow ? 45 : 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-1.5 h-1.5 md:w-2 md:h-2 border border-white/40 group-hover:border-white transition-colors duration-500"
              />
            </div>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
