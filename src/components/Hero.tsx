import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Springs for smooth parallax movement
  const springX = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 });
  const springY = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      // Calculate offset from center (-0.5 to 0.5)
      const x = (e.clientX / clientWidth) - 0.5;
      const y = (e.clientY / clientHeight) - 0.5;
      
      springX.set(x * 60); // Movement range in pixels
      springY.set(y * 60);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [springX, springY]);

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden pt-24"
    >
      {/* Background Grid & Stitch Lines */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 stitch-dash-x top-1/4" />
        <div className="absolute inset-0 stitch-dash-x top-3/4" />
        <div className="absolute inset-y-0 stitch-dash-y left-1/4" />
        <div className="absolute inset-y-0 stitch-dash-y right-1/4" />
      </div>

      {/* 3D Liquid Glass Objects in Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        {/* Large glass blob 1: Top Right */}
        <motion.div
          style={{ x: springX, y: springY }}
          animate={{
            borderRadius: ["42% 58% 70% 30% / 45% 45% 55% 55%", "70% 30% 52% 48% / 60% 40% 60% 40%", "42% 58% 70% 30% / 45% 45% 55% 55%"],
            rotate: [0, 120, 360],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[15%] right-[10%] w-64 h-64 md:w-80 md:h-80 liquid-glass-sphere opacity-70"
        />

        {/* Medium glass blob 2: Bottom Left (Ears shaped profile) */}
        <motion.div
          style={{
            x: useSpring(useMotionValue(0), { stiffness: 30, damping: 25 }),
            y: useSpring(useMotionValue(0), { stiffness: 30, damping: 25 })
          }}
          animate={{
            borderRadius: ["30% 70% 70% 30% / 30% 30% 70% 70%", "50% 50% 30% 70% / 50% 60% 40% 50%", "30% 70% 70% 30% / 30% 30% 70% 70%"],
            rotate: [0, -90, -360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-[10%] left-[8%] w-48 h-48 md:w-60 md:h-60 liquid-glass-sphere opacity-60"
        />

        {/* Small glass accent blob 3: Floating center background */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[60%] right-[30%] w-24 h-24 liquid-glass-sphere opacity-40 rounded-full"
        />
        
        {/* Shadow floor to blend elements */}
        <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(0,0,0,0)_60%,rgba(3,3,4,1)_100%]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">

        {/* Headline greeting (Serif Italic) */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif italic text-xl md:text-2xl text-gray-300 font-light mb-2"
        >
          Get to know about,
        </motion.p>

        {/* Large metallic title (Sans-Serif) */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight uppercase leading-none mb-6 font-sans text-metallic-silver select-none"
        >
          Gusti Jogishwara Adji
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-base sm:text-lg md:text-xl text-gray-400 font-light max-w-2xl leading-relaxed mb-10"
        >
          Aspiring <span className="text-white font-medium">Data Scientist</span> and <span className="text-white font-medium">Data Enthusiast</span> currently pursuing a Bachelor's degree in Data Science. Interested in Data Analytics, Machine Learning, Cloud Computing, IoT, and leveraging data to solve real-world problems.
        </motion.p>

        {/* Call to action button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <button
            onClick={scrollToProjects}
            className="glass-capsule px-8 py-4 rounded-full text-xs tracking-[0.3em] font-bold text-white uppercase flex items-center gap-3 cursor-pointer group"
          >
            <span>View Portfolio Logs</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4 text-white/60 group-hover:translate-x-1 transition-transform duration-300"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </motion.div>
      </div>

      {/* Bottom fade out overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#030304] to-transparent pointer-events-none" />
    </section>
  );
};
