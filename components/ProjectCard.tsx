import React, { useRef, useState, useEffect } from 'react';
import { Project } from '../types';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    setIsPlaying(true);
    if (videoRef.current) {
      const playPromise = videoRef.current.play();
      
      // Handle the play promise to prevent "AbortError" logs in the console
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          // 'AbortError' is expected when pause() is called before the video starts
          if (error.name !== 'AbortError') {
            console.error("Video playback failed:", error);
          }
        });
      }
    }
  };

  const handleMouseLeave = () => {
    setIsPlaying(false);
    
    // Immediate pause and reset for quicker response
    const video = videoRef.current;
    if (video) {
      try {
        video.pause();
        video.currentTime = 0;
      } catch (e) {
        // Silently catch errors related to pausing if the resource is still loading
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group relative w-full aspect-[16/9] bg-lux-gray overflow-hidden cursor-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Static Poster */}
      <img 
        src={project.posterUrl} 
        alt={project.title}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${isPlaying ? 'opacity-0' : 'opacity-100 group-hover:scale-105'}`}
      />

      {/* Video Overlay with subtle blur effect */}
      <video
        ref={videoRef}
        src={project.videoUrl}
        loop
        muted
        playsInline
        className={`absolute inset-0 w-full h-full object-cover transition-[opacity,filter] duration-500 ease-out ${
          isPlaying 
            ? 'opacity-100 blur-none' 
            : 'opacity-0 blur-[4px]'
        }`}
      />

      {/* Overlay Info */}
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 p-8 flex flex-col justify-between pointer-events-none">
        <div className="flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
          <span className="font-sans text-xs tracking-widest uppercase border border-white/30 px-3 py-1 rounded-full backdrop-blur-md">
            {project.category}
          </span>
          <span className="font-serif italic text-xl">{project.year}</span>
        </div>

        <div className="relative flex flex-col items-start overflow-hidden">
          {/* Client Name - Appears First */}
          <p className="font-serif italic text-lg text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mb-1">
            {project.client}
          </p>
          
          {/* Project Title - Staggered translation after client name */}
          <h3 className="font-sans font-bold text-4xl md:text-6xl uppercase tracking-tighter mix-blend-overlay text-white translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1] delay-[250ms]">
            {project.title}
          </h3>
        </div>
      </div>

      {/* Custom 'Play' cursor indicator centered in card */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
         <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
            <Play className="w-6 h-6 text-white fill-white" />
         </div>
      </div>
    </motion.div>
  );
};