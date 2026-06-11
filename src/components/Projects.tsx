import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Award, Code, BarChart, Server, Star, GitFork, GitBranch } from 'lucide-react';

interface ProjectData {
  number: string;
  title: string;
  category: string;
  badge?: string;
  description: string;
  technologies: string[];
  role: string;
  icon: React.ReactNode;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
}

const ProjectCard: React.FC<{ project: ProjectData }> = ({ project }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glossPos, setGlossPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    setTilt({
      x: -y * 10,
      y: x * 10
    });

    const glX = ((e.clientX - rect.left) / rect.width) * 100;
    const glY = ((e.clientY - rect.top) / rect.height) * 100;
    setGlossPos({ x: glX, y: glY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: isHovered ? 'none' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="glass-panel relative rounded-2xl p-6 md:p-8 flex flex-col justify-between overflow-hidden cursor-pointer select-none group h-full"
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 0.8 : 0,
          background: `radial-gradient(circle at ${glossPos.x}% ${glossPos.y}%, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0) 60%)`,
        }}
      />

      <div>
        <div className="flex items-center justify-between mb-8">
          <span className="font-serif italic text-3xl text-white/20 group-hover:text-white/40 transition-colors duration-300">
            {project.number}
          </span>
          <div className="flex gap-2">
            {project.badge && (
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[9px] tracking-wider text-gray-300 font-mono">
                <Award className="w-3 h-3 text-white/70" />
                {project.badge}
              </span>
            )}
            <span className="font-serif italic text-[11px] text-gray-400 group-hover:text-white transition-colors duration-300">
              {project.category}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3.5 mb-5">
          <div className="p-3 rounded-xl bg-white/5 border border-white/5 group-hover:border-white/10 transition-colors duration-300">
            {project.icon}
          </div>
          <h3 className="font-sans font-bold text-lg leading-snug text-white group-hover:text-metallic-silver transition-colors duration-300">
            {project.title}
          </h3>
        </div>

        <p className="text-sm text-gray-400 leading-relaxed font-light mb-8 group-hover:text-gray-300 transition-colors duration-300">
          {project.description}
        </p>
      </div>

      <div>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech, tIdx) => (
            <span
              key={tIdx}
              className="px-2.5 py-1 rounded-md border border-white/5 bg-white/1 text-[10px] text-gray-400 font-mono"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-500">
          <span className="tracking-wider uppercase">ROLE // {project.role}</span>
          <a
            href="https://github.com/jogishwara"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 group-hover:text-white transition-colors duration-300 cursor-pointer"
          >
            DETAILS <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>
      </div>
    </div>
  );
};

export const Projects: React.FC = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('https://api.github.com/users/jogishwara/repos?sort=updated&per_page=12')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch repositories');
        return res.json();
      })
      .then((data) => {
        // Filter out forks and take top 6 repositories
        const filtered = data
          .filter((repo: GitHubRepo) => !repo.fork)
          .slice(0, 6);
        setRepos(filtered);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  const projectsData: ProjectData[] = [
    {
      number: '01',
      title: 'Anti-Spoofing Face Recognition',
      category: 'Computer Vision',
      badge: 'FIND IT UGM - National Finalist',
      description: 'Designed an advanced face spoof detection system. Developed using the ConvNeXt deep learning architecture, incorporating intensive data augmentation, pre-processing, and multi-frame consistency algorithms.',
      technologies: ['Python', 'PyTorch', 'ConvNeXt', 'OpenCV', 'Data Augmentations'],
      role: 'Core ML Architect',
      icon: <Code className="w-5 h-5 text-white/80" />
    },
    {
      number: '02',
      title: 'Football Score Prediction Model',
      category: 'Statistical Modeling',
      badge: 'GAMMAFEST IPB - Finalist',
      description: 'Engineered an analytical system utilizing the Poisson Bivariate distribution to model and forecast sports scores. Executed comprehensive feature engineering and data pipelines for historical football metrics.',
      technologies: ['R', 'Poisson Bivariate', 'Feature Engineering', 'Data Preprocessing'],
      role: 'Statistical Analyst',
      icon: <BarChart className="w-5 h-5 text-white/80" />
    },
    {
      number: '03',
      title: 'Automated SOL Trading Software',
      category: 'Cloud Engineering & FinTech',
      badge: 'UPN "Veteran" Jatim',
      description: 'Engineered a real-time automated trading script executing on the Solana chain based on MA/EMA Line cross-strategies. Configured robust deployments in Virtual Machines on Google Cloud Platform.',
      technologies: ['Python', 'Solana Web3', 'GCP VM', 'Trading Indicators', 'MA/EMA'],
      role: 'Backend & System Engineer',
      icon: <Server className="w-5 h-5 text-white/80" />
    },
    {
      number: '04',
      title: 'Tokopedia Analytics & Scraping',
      category: 'Data Scraper & Analytics',
      description: 'Built automated web scraping engines extracting real-time e-commerce data from Tokopedia. Assembled interactive executive dashboards to monitor price trends, seller distributions, and category metrics.',
      technologies: ['Python', 'Streamlit', 'Tableau', 'Web Scraping', 'Pandas'],
      role: 'Fullstack Analyst',
      icon: <BarChart className="w-5 h-5 text-white/80" />
    }
  ];

  return (
    <section id="projects" className="relative py-24 px-4 max-w-5xl mx-auto z-10 font-sans">
      {/* Stitch Dash Divider */}
      <div className="w-full stitch-dash-x h-px mb-20 opacity-30" />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="font-serif italic text-lg text-gray-400 block mb-2">Project Repository</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase text-white">
            Featured Projects
          </h2>
        </div>
        <div className="text-right mt-4 md:mt-0 font-mono text-[10px] text-gray-500 tracking-widest uppercase">
          [ SYSTEM_MODELS // ENGAGED ]
        </div>
      </div>

      {/* 2x2 Grid Layout for Featured Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
        {projectsData.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>

      {/* Section Divider */}
      <div className="flex items-center gap-4 mb-12">
        <h3 className="font-sans font-bold text-xs uppercase tracking-[0.25em] text-white shrink-0">
          Live GitHub Repositories
        </h3>
        <div className="w-full stitch-dash-x h-px opacity-20" />
      </div>

      {/* Dynamic Repositories Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((skeleton) => (
            <div
              key={skeleton}
              className="glass-panel rounded-xl p-5 h-44 animate-pulse-slow flex flex-col justify-between"
            >
              <div>
                <div className="h-4 bg-white/10 w-2/3 rounded mb-3" />
                <div className="h-3 bg-white/5 w-full rounded mb-1.5" />
                <div className="h-3 bg-white/5 w-5/6 rounded" />
              </div>
              <div className="h-3 bg-white/10 w-1/3 rounded" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="glass-panel rounded-xl p-8 text-center border border-white/5">
          <p className="text-xs text-gray-400 font-mono">
            [ ERROR: FAILED_TO_FETCH_LIVE_REPOS ]
          </p>
          <a
            href="https://github.com/jogishwara"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] text-white tracking-widest uppercase mt-4 inline-flex items-center gap-1.5 hover:underline font-mono"
          >
            Go Directly to GitHub <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {repos.map((repo, rIdx) => (
            <motion.a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              key={repo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: rIdx * 0.05 }}
              whileHover={{ y: -3 }}
              className="glass-panel rounded-xl p-5 flex flex-col justify-between hover:border-white/15 hover:bg-white/5 transition-all duration-300 cursor-pointer h-44"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-sans font-bold text-xs tracking-wider text-white truncate max-w-[80%] uppercase">
                    {repo.name.replace(/[-_]/g, ' ')}
                  </h4>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-white" />
                </div>
                <p className="text-[11px] text-gray-400 line-clamp-3 leading-relaxed font-light mb-4">
                  {repo.description || 'No repository description details compiled.'}
                </p>
              </div>

              <div className="flex items-center justify-between font-mono text-[9px] text-gray-500 pt-3 border-t border-white/5">
                <span className="flex items-center gap-1">
                  <GitBranch className="w-3 h-3" />
                  {repo.language || 'Data Science'}
                </span>
                <div className="flex gap-2.5">
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3" /> {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3 h-3" /> {repo.forks_count}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      )}
    </section>
  );
};
