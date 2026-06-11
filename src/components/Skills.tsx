import React from 'react';
import { motion } from 'framer-motion';
import { Code, Terminal, Brain } from 'lucide-react';

export const Skills: React.FC = () => {
  const categories = [
    {
      id: '01',
      title: 'Languages',
      icon: <Code className="w-5 h-5 text-white/75" />,
      skills: ['Python', 'SQL', 'R']
    },
    {
      id: '02',
      title: 'Tools & Environment',
      icon: <Terminal className="w-5 h-5 text-white/75" />,
      skills: ['MySQL', 'XAMPP', 'Streamlit', 'SQLite', 'Visual Studio Code']
    },
    {
      id: '03',
      title: 'Core Expertise',
      icon: <Brain className="w-5 h-5 text-white/75" />,
      skills: ['Data Cleaning', 'Data Preprocessing', 'Data Visualization', 'Database Fundamental']
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
      }
    }
  };

  return (
    <section id="skills" className="relative py-24 px-4 max-w-5xl mx-auto z-10">
      {/* Stitch Dash Divider */}
      <div className="w-full stitch-dash-x h-px mb-20 opacity-30" />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="font-serif italic text-lg text-gray-400 block mb-2">Capabilities Matrix</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase font-sans text-white">
            Technical Stack & Core Skills
          </h2>
        </div>
        <div className="text-right mt-4 md:mt-0 font-mono text-[10px] text-gray-500 tracking-widest uppercase">
          [ ARCH_V4.0 // PREPROCESS_READY ]
        </div>
      </div>

      {/* Grid Layout */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {categories.map((category, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between group transition-all duration-500"
          >
            <div>
              {/* Header inside the module */}
              <div className="flex items-start justify-between mb-8">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 group-hover:border-white/10 transition-colors duration-300">
                  {category.icon}
                </div>
                {/* Accent Font: Cormorant Garamond for module numbering */}
                <span className="font-serif italic text-2xl text-gray-600 group-hover:text-white/30 transition-colors duration-300">
                  Module {category.id}
                </span>
              </div>

              {/* Title of Category */}
              <h3 className="font-sans font-bold text-lg tracking-wider text-white mb-6 uppercase">
                {category.title}
              </h3>

              {/* Skills badges list */}
              <div className="flex flex-wrap gap-2.5 mb-8">
                {category.skills.map((skill, sIdx) => (
                  <motion.div
                    key={sIdx}
                    whileHover={{ scale: 1.03 }}
                    className="px-3.5 py-1.5 rounded-lg border border-white/5 bg-white/2 hover:bg-white/5 hover:border-white/15 text-xs text-gray-300 hover:text-white transition-all duration-300 flex items-center gap-1.5 font-mono"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/40" />
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Design accents inspired by stitching and structural details */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-500">
              <span className="tracking-widest">[STATUS: COMPILED]</span>
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-white/10 rounded-full" />
                <span className="w-1.5 h-1.5 bg-white/20 rounded-full" />
                <span className="w-1.5 h-1.5 bg-white/30 rounded-full group-hover:bg-white/60 transition-colors duration-300" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
