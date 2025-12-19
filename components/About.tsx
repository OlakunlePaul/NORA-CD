import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ManifestoWord = ({ children, progress, range }: { children: string, progress: any, range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.1, 1]);
  const blur = useTransform(progress, range, ['blur(8px)', 'blur(0px)']);
  
  return (
    <motion.span 
      style={{ opacity, filter: blur }}
      className="inline-block mr-[0.25em]"
    >
      {children}
    </motion.span>
  );
};

const WireframeModule = ({ children, index }: { children: string, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative px-4 py-3 border border-white/5 hover:border-white/20 transition-all duration-500 overflow-hidden cursor-none"
    >
      {/* Animated Wireframe Background */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 border border-white/40 flex items-center justify-center"
          style={{ rotateX: 45, rotateY: 45 }}
        >
          <div className="w-12 h-12 border border-white/20" />
        </motion.div>
      </div>

      <div className="relative z-10 flex items-center gap-3 group-hover:translate-x-1 transition-transform duration-500">
        <div className="w-1 h-1 bg-zinc-800 group-hover:bg-white transition-colors" />
        <span className="text-[10px] tracking-[0.4em] uppercase text-zinc-500 group-hover:text-white transition-colors">
          {children}
        </span>
      </div>
    </motion.div>
  );
};

const TerminalLog = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const allLogs = [
    "INITIALIZING_CAPABILITY_SCAN...",
    "RENDER_ENGINE: UNREAL_5.4_ACTIVE",
    "CLIENT_ARCHIVE_V.01_LOADED",
    "DEPTH_MAP: SYNTHESIZING...",
    "VOID_STREAM: STABLE",
    "KINETIC_BUFFER: 98%",
    "NOIR_OS: V.04.2_READY",
    "LIGHT_SCULPT_PROTOCOL: ENABLED",
    "SYSTEM_INTEGRITY: OPTIMAL"
  ];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setLogs(prev => [...prev.slice(-5), allLogs[index]]);
      index = (index + 1) % allLogs.length;
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-12 font-mono text-[7px] tracking-[0.2em] text-zinc-700 uppercase space-y-1.5">
      {logs.map((log, i) => (
        <motion.p
          key={`${log}-${i}`}
          initial={{ opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          className={i === logs.length - 1 ? "text-zinc-400" : "text-zinc-800"}
        >
          {`> ${log}`}
        </motion.p>
      ))}
    </div>
  );
};

export const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const manifestoText = "We operate at the intersection of cinema and interactive design. Our work is not just seen, but felt—creating visceral digital experiences for luxury fashion houses and forward-thinking cultural institutions.";
  const words = manifestoText.split(" ");

  return (
    <div id="about">
      {/* SECTION 1: CINEMATIC MANIFESTO */}
      <section ref={containerRef} className="relative w-full h-[200vh] bg-zinc-950/40 backdrop-blur-3xl text-white border-t border-white/5">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden px-8">
          {/* Corner Brackets */}
          <div className="absolute top-16 left-16 w-4 h-4 border-t border-l border-white/10" />
          <div className="absolute top-16 right-16 w-4 h-4 border-t border-r border-white/10" />
          <div className="absolute bottom-16 left-16 w-4 h-4 border-b border-l border-white/10" />
          <div className="absolute bottom-16 right-16 w-4 h-4 border-b border-r border-white/10" />

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mb-12"
            >
              <span className="text-[8px] uppercase tracking-[0.8em] text-zinc-600 block mb-4">Archive_Manifesto</span>
              <h2 className="font-serif italic text-3xl md:text-5xl text-zinc-400">Philosophy</h2>
              <div className="w-8 h-[1px] bg-zinc-800 mt-6 mx-auto" />
            </motion.div>

            <p className="text-2xl md:text-4xl font-sans font-light leading-[1.3] tracking-tight flex flex-wrap justify-center">
              {words.map((word, i) => {
                const totalWords = words.length;
                const step = 1 / totalWords;
                const start = i * step;
                const end = Math.min(start + (step * 2), 1);
                
                return (
                  <ManifestoWord key={i} progress={scrollYProgress} range={[start, end]}>
                    {word}
                  </ManifestoWord>
                );
              })}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: TECHNICAL GRID */}
      <section className="relative w-full py-48 px-8 bg-zinc-950 text-white border-t border-white/5">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-24 relative z-10">
          <div className="md:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="sticky top-32"
            >
              <span className="text-[8px] uppercase tracking-[0.8em] text-zinc-600 mb-4 block">System_Capabilities</span>
              <h3 className="font-serif italic text-2xl text-zinc-400">Agency_Structure</h3>
              <div className="w-12 h-[1px] bg-zinc-800 mt-8" />
              
              <TerminalLog />
            </motion.div>
          </div>

          <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <h4 className="text-white text-xs uppercase tracking-widest">Services</h4>
                <div className="flex-1 h-[1px] bg-zinc-900" />
                <span className="text-[8px] text-zinc-800">01</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {["Art Direction", "3D Motion Design", "Creative Coding", "Experience Design"].map((s, i) => (
                  <WireframeModule key={s} index={i}>{s}</WireframeModule>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <h4 className="text-white text-xs uppercase tracking-widest">Clients</h4>
                <div className="flex-1 h-[1px] bg-zinc-900" />
                <span className="text-[8px] text-zinc-800">02</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {["Haute Couture", "Tech Giants", "Museums", "Automotive"].map((c, i) => (
                  <WireframeModule key={c} index={i}>{c}</WireframeModule>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};