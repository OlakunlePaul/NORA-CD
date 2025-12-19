import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import { ProjectCard } from './ProjectCard';
import { AuroraBackground } from './AuroraBackground';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types';

export const Work: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeSide, setActiveSide] = useState<'left' | 'right' | null>(null);

  const handleHover = (project: Project | null, index: number | null) => {
    setActiveProject(project);
    if (index === null) {
      setActiveSide(null);
    } else {
      setActiveSide(index % 2 === 0 ? 'left' : 'right');
    }
  };

  return (
    <section id="work" className="relative w-full min-h-screen bg-void px-4 md:px-12 py-32 overflow-hidden">
      <AuroraBackground />
      
      {/* Glassmorphic Overlay for the whole section */}
      <div className="absolute inset-0 z-10 bg-black/40 backdrop-blur-3xl" />

      {/* Floating Technical Metadata Panel (Dynamic Glass Pylon) */}
      <div className={`fixed top-1/2 -translate-y-1/2 z-50 pointer-events-none hidden lg:block transition-all duration-700 ease-[0.16,1,0.3,1] ${
        activeSide === 'left' ? 'right-8' : 'left-8'
      }`}>
        <AnimatePresence mode="wait">
          {activeProject && (
            <motion.div
              key={activeProject.id}
              initial={{ 
                opacity: 0, 
                x: activeSide === 'left' ? 40 : -40, 
                filter: 'blur(10px)' 
              }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ 
                opacity: 0, 
                x: activeSide === 'left' ? 40 : -40, 
                filter: 'blur(10px)' 
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`w-80 flex flex-col gap-6 p-10 bg-black/40 backdrop-blur-3xl border border-white/5 shadow-2xl ${
                activeSide === 'left' ? 'items-end text-right' : 'items-start text-left'
              }`}
            >
              <div className={`flex flex-col ${activeSide === 'left' ? 'items-end' : 'items-start'}`}>
                <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-500 mb-2">Project_Archive</span>
                <h3 className="font-serif italic text-4xl text-white leading-none">{activeProject.title}</h3>
              </div>

              <div className={`w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent ${
                activeSide === 'left' ? 'bg-gradient-to-l' : 'bg-gradient-to-r'
              }`} />

              <div className="space-y-6">
                <div className={`flex flex-col ${activeSide === 'left' ? 'items-end' : 'items-start'}`}>
                  <span className="text-[8px] uppercase tracking-[0.4em] text-zinc-600 mb-1">Client</span>
                  <p className="text-sm text-zinc-300 font-sans tracking-widest">{activeProject.client}</p>
                </div>
                
                <div className={`flex flex-col ${activeSide === 'left' ? 'items-end' : 'items-start'}`}>
                  <span className="text-[8px] uppercase tracking-[0.4em] text-zinc-600 mb-1">Category</span>
                  <p className="text-sm text-zinc-300 font-sans tracking-widest">{activeProject.category}</p>
                </div>

                <div className={`flex flex-col ${activeSide === 'left' ? 'items-end' : 'items-start'}`}>
                  <span className="text-[8px] uppercase tracking-[0.4em] text-zinc-600 mb-1">Year</span>
                  <p className="font-serif italic text-xl text-white">{activeProject.year}</p>
                </div>
              </div>

              <div className={`mt-8 flex items-center gap-4 ${activeSide === 'left' ? 'flex-row' : 'flex-row-reverse'}`}>
                <p className={`text-[8px] uppercase tracking-[0.8em] text-zinc-500 [writing-mode:vertical-rl] ${
                  activeSide === 'left' ? 'rotate-180' : ''
                }`}>
                  SCAN_COMPLETE
                </p>
                <div className="w-[1px] h-12 bg-gradient-to-t from-zinc-800 to-transparent" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Increased z-index to 30 to sit above Aurora layers */}
      <div className="relative z-30 max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end border-b border-white/5 pb-8 backdrop-blur-sm">
          <h2 className="font-serif text-5xl md:text-7xl text-white">
            Selected Works
          </h2>
          <span className="text-zinc-500 font-sans uppercase tracking-widest text-sm mt-4 md:mt-0">
            (2023 — 2024)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12">
          {PROJECTS.map((project, index) => (
            <div key={project.id} className={`${index % 2 === 1 ? 'md:mt-24' : ''}`}>
              {/* Wraps ProjectCard in a link to simulate navigation */}
              <a href={`#project/${project.id}`} className="block w-full cursor-none">
                <ProjectCard 
                  project={project} 
                  index={index} 
                  onHover={handleHover}
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};