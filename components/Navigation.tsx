import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navVariants: Variants = {
  hidden: { 
    opacity: 0,
    y: -20 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: -20 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.8, 
      ease: [0.16, 1, 0.3, 1] 
    }
  }
};

const mobileMenuVariants: Variants = {
  hidden: { 
    opacity: 0,
    y: -20,
    clipPath: 'inset(0 0 100% 0)'
  },
  visible: { 
    opacity: 1, 
    y: 0,
    clipPath: 'inset(0 0 0% 0)',
    transition: { 
      duration: 0.6, 
      ease: [0.16, 1, 0.3, 1] 
    }
  },
  exit: {
    opacity: 0,
    y: -20,
    clipPath: 'inset(0 0 100% 0)',
    transition: { 
      duration: 0.4, 
      ease: [0.16, 1, 0.3, 1] 
    }
  }
};

const AnimatedNavLink = ({ label, href, onClick }: { label: string; href: string; onClick?: () => void }) => {
  return (
    <a 
      href={href} 
      onClick={onClick}
      className="group relative inline-block overflow-hidden h-[14px] cursor-none"
    >
      <div className="flex flex-col transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:-translate-y-1/2">
        <span className="text-[10px] h-[14px] leading-[14px] uppercase tracking-[0.4em] text-white/60 group-hover:text-white transition-colors duration-300">
          {label}
        </span>
        <span className="text-[10px] h-[14px] leading-[14px] uppercase tracking-[0.4em] text-white italic">
          {label}
        </span>
      </div>
      <motion.div 
        className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-500 ease-[0.16,1,0.3,1]"
      />
    </a>
  );
};

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        initial="hidden"
        animate="visible"
        variants={navVariants}
        className={`fixed top-0 left-0 w-full z-50 px-8 py-6 transition-all duration-700 ease-[0.16,1,0.3,1] ${
          isScrolled 
            ? 'bg-black/40 backdrop-blur-xl py-4 border-b border-white/5' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1800px] mx-auto flex justify-between items-center">
          <motion.div 
            variants={itemVariants} 
            className="flex items-center gap-4 group cursor-none"
          >
            <div className="w-8 h-8 border border-white/20 flex items-center justify-center group-hover:border-white transition-colors duration-500">
              <div className="w-1.5 h-1.5 bg-white group-hover:scale-150 transition-transform duration-500" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-[0.3em] font-sans leading-none">NOIR</span>
              <span className="text-[7px] uppercase tracking-[0.5em] text-zinc-500 group-hover:text-zinc-300 transition-colors duration-500">Motion Studio</span>
            </div>
          </motion.div>
          
          {/* Desktop Nav */}
          <ul className="hidden md:flex space-x-12">
            {NAV_LINKS.map((link) => (
              <motion.li key={link.label} variants={itemVariants}>
                <AnimatedNavLink label={link.label} href={link.href} />
              </motion.li>
            ))}
          </ul>

          {/* Mobile Menu Trigger */}
          <motion.button 
            variants={itemVariants}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white cursor-none group"
          >
            {isMobileMenuOpen ? (
              <X size={20} className="group-hover:rotate-90 transition-transform duration-500" />
            ) : (
              <Menu size={20} className="group-hover:scale-110 transition-transform duration-500" />
            )}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={mobileMenuVariants}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center p-8 md:hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none" />
            
            <ul className="space-y-8 text-center relative z-10">
              {NAV_LINKS.map((link, i) => (
                <motion.li 
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                >
                  <a 
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-3xl font-serif italic text-white hover:text-zinc-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-12 flex flex-col items-center gap-4"
            >
              <div className="w-[1px] h-12 bg-zinc-800" />
              <p className="text-[8px] uppercase tracking-[0.5em] text-zinc-600">
                &copy; 2024 NOIR STUDIO
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};