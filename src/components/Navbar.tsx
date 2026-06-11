import React from 'react';
import { motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  const navItems = ['Home', 'Skills', 'Projects', 'Experience'];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4"
    >
      <nav className="glass-panel w-full max-w-5xl rounded-full px-6 py-3.5 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 group-hover:border-white/30 transition-all duration-300">
            {/* Styled Stitch Silhouette Logo */}
            <svg viewBox="0 0 100 100" className="w-8 h-8 text-white/90 group-hover:scale-110 transition-transform duration-300">
              {/* Head Outline (dashed for tech aesthetic) */}
              <circle cx="50" cy="55" r="15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3, 2" />
              {/* Left ear */}
              <path d="M 37,47 C 12,32 10,58 37,60 Z" fill="rgba(255,255,255,0.05)" stroke="currentColor" strokeWidth="1.5" />
              <path d="M 34,51 C 18,41 17,54 34,55 Z" fill="rgba(255,255,255,0.15)" />
              {/* Right ear */}
              <path d="M 63,47 C 88,32 90,58 63,60 Z" fill="rgba(255,255,255,0.05)" stroke="currentColor" strokeWidth="1.5" />
              <path d="M 66,51 C 82,41 83,54 66,55 Z" fill="rgba(255,255,255,0.15)" />
              {/* Top hair tuft */}
              <path d="M 50,40 C 50,33 48,34 50,30 C 52,34 50,33 50,40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              {/* Abstract single eye core (data center) */}
              <circle cx="50" cy="55" r="3" fill="currentColor" />
            </svg>
            <div className="absolute inset-0 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
          </div>
          <span className="font-sans font-bold text-sm tracking-[0.25em] text-white/90 group-hover:text-white transition-colors duration-300">
            GUSTI <span className="font-serif italic font-light tracking-normal text-white/50 text-xs">J.</span>
          </span>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="relative text-xs tracking-[0.2em] font-medium text-gray-400 hover:text-white transition-colors duration-300 uppercase cursor-pointer"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Right Action Spacer to maintain centered menu alignment */}
        <div className="w-10 h-10 hidden sm:block pointer-events-none" />
      </nav>
    </motion.header>
  );
};
