import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, Shield, Compass, ChevronDown } from 'lucide-react';

interface TimelineItem {
  id: number;
  role: string;
  organization: string;
  duration: string;
  icon: React.ReactNode;
  summary: string;
  details: string[];
}

const TimelineCard: React.FC<{ item: TimelineItem; index: number }> = ({ item, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex flex-col md:flex-row md:items-start gap-8 md:gap-12 w-full mb-12">
      {/* Timeline Node Connector */}
      <div className="absolute left-[19px] md:left-1/2 top-0 bottom-[-48px] w-px bg-gradient-to-b from-white/40 via-white/10 to-transparent pointer-events-none md:-translate-x-1/2" />

      {/* Center Liquid Sphere Node */}
      <div className="absolute left-0 md:left-1/2 top-3 z-20 flex items-center justify-center md:-translate-x-1/2">
        <motion.div
          whileHover={{ scale: 1.3 }}
          onClick={() => setIsOpen(!isOpen)}
          className={`w-10 h-10 rounded-full liquid-glass-sphere flex items-center justify-center cursor-pointer transition-colors duration-300 ${isOpen ? 'border-white/40 shadow-[0_0_15px_rgba(255,255,255,0.25)]' : 'border-white/10'}`}
        >
          <div className={`w-3 h-3 rounded-full transition-all duration-300 ${isOpen ? 'bg-white scale-110' : 'bg-white/40'}`} />
        </motion.div>
      </div>

      {/* Left Column (Desktop Date Alignment) */}
      <div className={`w-full md:w-1/2 flex pl-16 md:pl-0 ${index % 2 === 0 ? 'md:justify-end md:text-right' : 'md:order-2 md:text-left'}`}>
        <div className="md:pt-4">
          <div className={`flex items-center gap-2 text-xs font-mono text-gray-500 mb-1 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
            <Calendar className="w-3.5 h-3.5 text-white/50" />
            <span className="font-serif italic text-sm tracking-wide text-gray-300">{item.duration}</span>
          </div>
          <h4 className="text-xs tracking-widest font-mono text-gray-400 uppercase">{item.organization}</h4>
        </div>
      </div>

      {/* Right Column (Timeline Card container) */}
      <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${index % 2 === 0 ? 'md:order-2' : 'md:justify-end'}`}>
        <motion.div
          layout
          onClick={() => setIsOpen(!isOpen)}
          className="glass-panel glass-panel-hover rounded-2xl p-6 relative cursor-pointer overflow-hidden transition-all duration-300"
        >
          {/* Accent border */}
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-white/30 to-transparent" />

          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-sans font-bold text-base text-white tracking-wide uppercase leading-tight mb-2">
                {item.role}
              </h3>
              <p className="text-xs text-gray-400 font-light font-sans">
                {item.summary}
              </p>
            </div>
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="p-1.5 rounded-lg bg-white/5 border border-white/5 text-gray-400 group-hover:text-white"
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </div>

          {/* Expandable Section */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden mt-6 pt-6 border-t border-white/5"
              >
                <ul className="space-y-3">
                  {item.details.map((detail, dIdx) => (
                    <motion.li
                      key={dIdx}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: dIdx * 0.08 }}
                      className="flex items-start gap-3 text-xs text-gray-400 font-light"
                    >
                      <div className="p-0.5 mt-0.5 rounded-full bg-white/10 text-white/70">
                        {item.icon}
                      </div>
                      <span className="leading-relaxed">{detail}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export const Experience: React.FC = () => {
  const timelineData: TimelineItem[] = [
    {
      id: 1,
      role: 'Ketua Himpunan Mahasiswa Sains Data',
      organization: 'HIMASADA - Himpunan Mahasiswa Sains Data UPN "Veteran" Jawa Timur',
      duration: 'Mar 2026 - Dec 2026',
      icon: <Users className="w-3 h-3" />,
      summary: 'Executive leadership representing the Data Science student body.',
      details: [
        'Directed 39 executive members across 5 operational divisions.',
        'Supervised and coordinated the execution of 12 organizational and national scale programs.',
        'Established strategic alignment and inter-departmental synergies to drive high performance.'
      ]
    },
    {
      id: 2,
      role: 'Kepala Departemen Advokasi & Kesejahteraan',
      organization: 'HIMASADA - Himpunan Mahasiswa Sains Data UPN "Veteran" Jawa Timur',
      duration: 'Apr 2025 - Dec 2025',
      icon: <Shield className="w-3 h-3" />,
      summary: 'Directed advocacy systems, academic support, and student welfare operations.',
      details: [
        'Managed a designated team to execute advocacy pathways and welfare assessment pipelines.',
        'Successfully bridged student aspirations and administrative protocols with academic authorities.',
        'Facilitated conflict resolution and financial scholarship pathways for fellow students.'
      ]
    },
    {
      id: 3,
      role: 'Divisional Leadership',
      organization: 'GELAR RASA // NGOSA KATA // GO DIGITAL // OPEN TALK 2025 // STUDI BANDING HIMASADA x STUDIO STATISTIKA UB',
      duration: 'Leadership Tenure',
      icon: <Compass className="w-3 h-3" />,
      summary: 'Strategic direction, documentation, design, and publication management.',
      details: [
        'Headed digital marketing pipelines, creating dynamic documentation systems and design standards.',
        'Spearheaded creative operations for major digital, publications, and student engagement campaigns.',
        'Created high-impact visuals, publication timelines, and coordinated content production workflows.'
      ]
    }
  ];

  return (
    <section id="experience" className="relative py-24 px-4 max-w-5xl mx-auto z-10">
      {/* Stitch Dash Divider */}
      <div className="w-full stitch-dash-x h-px mb-20 opacity-30" />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="font-serif italic text-lg text-gray-400 block mb-2">Leadership Log</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase font-sans text-white">
            Experience Timeline
          </h2>
        </div>
        <div className="text-right mt-4 md:mt-0 font-mono text-[10px] text-gray-500 tracking-widest uppercase">
          [ DEPT_OP // CHRONO_LOADED ]
        </div>
      </div>

      {/* Timeline Wrapper */}
      <div className="relative mt-12 px-2">
        {timelineData.map((item, idx) => (
          <TimelineCard key={item.id} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
};
