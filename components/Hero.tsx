
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { AuroraBackground } from './AuroraBackground';
import { SnowParticles } from './SnowParticles';
import { Snowflake, Sparkles, Loader2, Info } from 'lucide-react';
import { generateHeroVideo } from '../services/geminiService';

export const Hero: React.FC = () => {
  const [showSnow, setShowSnow] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const { scrollY } = useScroll();

  // Parallax effects
  const yDigital = useTransform(scrollY, [0, 500], [0, 200]);
  const yAlchemy = useTransform(scrollY, [0, 500], [0, 100]);

  const handleReimagine = async () => {
    try {
      // Accessing aistudio via any to bypass conflicting global type definitions in the environment
      const aistudio = (window as any).aistudio;
      const hasKey = await aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await aistudio.openSelectKey();
        // Proceeding immediately as per instructions to avoid race conditions
      }

      setIsGenerating(true);
      const prompt = "High-end fashion commercial motion background, cinematic lighting, fluid abstract shapes, noir aesthetic, deep shadows, 4k resolution, slow movement, elegant textures";
      const videoUrl = await generateHeroVideo(prompt);
      setGeneratedVideoUrl(videoUrl);
    } catch (error: any) {
      console.error("Generation failed:", error);
      // Handle the case where the API key is not found or project is missing billing
      if (error?.message?.includes("Requested entity was not found")) {
        await (window as any).aistudio.openSelectKey();
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden bg-void">
      {/* Dynamic Background Layer */}
      <AnimatePresence mode="wait">
        {generatedVideoUrl ? (
          <motion.video
            key="generated-video"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            src={generatedVideoUrl}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
        ) : (
          <motion.div key="aurora-bg" exit={{ opacity: 0 }}>
            <AuroraBackground />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Loading Overlay */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-xl"
          >
            <div className="relative flex flex-col items-center">
              <Loader2 className="w-12 h-12 text-white animate-spin mb-6" />
              <h2 className="font-serif italic text-2xl tracking-widest text-white mb-2">
                Synthesizing Reality
              </h2>
              <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 animate-pulse">
                Veo 3.1 is rendering your atmosphere...
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Conditional Snow Effect */}
      <AnimatePresence>
        {showSnow && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-20 pointer-events-none"
          >
            <SnowParticles />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="z-30 text-center text-white relative">
        <motion.div style={{ y: yDigital }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          >
            <h1 className="font-serif italic text-6xl md:text-9xl leading-none opacity-80">
              Digital
            </h1>
          </motion.div>
        </motion.div>
        
        <motion.div style={{ y: yAlchemy }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
          >
            <h1 className="font-sans font-bold text-[12vw] md:text-[14vw] leading-[0.85] tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600">
              Alchemy
            </h1>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1.1 }}
          className="mt-12 flex flex-col items-center"
        >
          <div className="flex gap-4 items-center mb-8">
            <button
              onClick={handleReimagine}
              className="px-6 py-2 border border-white/20 hover:bg-white hover:text-black transition-all duration-500 rounded-full flex items-center gap-2 group cursor-none"
            >
              <Sparkles size={14} className="group-hover:animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest font-sans font-medium">Reimagine Atmosphere</span>
            </button>
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 border border-white/10 rounded-full text-zinc-500 hover:text-white transition-colors cursor-none"
              title="Veo requires a paid API key"
            >
              <Info size={14} />
            </a>
          </div>
          <p className="text-sm md:text-base font-sans tracking-[0.3em] uppercase text-zinc-400">
            Motion Direction & Interaction Design
          </p>
          <div className="w-[1px] h-24 bg-gradient-to-b from-zinc-500 to-transparent mt-8"></div>
        </motion.div>
      </div>

      {/* Snow Toggle Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        onClick={() => setShowSnow(!showSnow)}
        className="absolute bottom-12 right-12 z-40 flex items-center gap-2 group cursor-none"
      >
        <span className={`text-[10px] uppercase tracking-widest text-zinc-500 transition-colors duration-300 ${showSnow ? 'text-white' : 'group-hover:text-zinc-300'}`}>
          {showSnow ? 'Disable Particles' : 'Enable Particles'}
        </span>
        <div className={`p-2 rounded-full border border-zinc-800 transition-all duration-500 ${showSnow ? 'bg-white text-black border-white' : 'bg-transparent text-zinc-500 group-hover:border-zinc-500'}`}>
          <Snowflake size={14} className={showSnow ? 'animate-spin-slow' : ''} />
        </div>
      </motion.button>
    </section>
  );
};
