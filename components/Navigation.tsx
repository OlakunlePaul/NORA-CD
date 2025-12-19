import React from 'react';
import { NAV_LINKS } from '../constants';
import { motion, Variants } from 'framer-motion';

const navVariants: Variants = {
  hidden: { 
    opacity: 0,
    y: -10 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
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

export const Navigation: React.FC = () => {
  return (
    <motion.nav 
      initial="hidden"
      animate="visible"
      variants={navVariants}
      className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference text-white"
    >
      <motion.div variants={itemVariants} className="text-xl font-bold tracking-[0.2em] font-sans">
        NOIR
      </motion.div>
      
      <ul className="flex space-x-12 hidden md:flex">
        {NAV_LINKS.map((link) => (
          <motion.li key={link.label} variants={itemVariants}>
            <a 
              href={link.href} 
              className="text-sm uppercase tracking-widest hover:text-gray-400 transition-colors duration-300"
            >
              {link.label}
            </a>
          </motion.li>
        ))}
      </ul>

      <motion.div variants={itemVariants} className="md:hidden">
        {/* Mobile menu placeholder */}
        <div className="w-8 h-0.5 bg-white mb-1.5"></div>
        <div className="w-8 h-0.5 bg-white"></div>
      </motion.div>
    </motion.nav>
  );
};