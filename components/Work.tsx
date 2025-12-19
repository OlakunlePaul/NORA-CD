import React from 'react';
import { PROJECTS } from '../constants';
import { ProjectCard } from './ProjectCard';
import { AuroraBackground } from './AuroraBackground';

export const Work: React.FC = () => {
  return (
    <section id="work" className="relative w-full min-h-screen bg-void px-4 md:px-12 py-32 overflow-hidden">
      <AuroraBackground />

      {/* Increased z-index to 30 to sit above Aurora layers */}
      <div className="relative z-30 max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end border-b border-zinc-800 pb-8">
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
                <ProjectCard project={project} index={index} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};