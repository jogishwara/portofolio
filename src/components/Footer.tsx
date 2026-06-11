import { Mail, MapPin, Terminal } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative py-16 px-4 max-w-5xl mx-auto z-10">
      {/* Stitch Dash Divider */}
      <div className="w-full stitch-dash-x h-px mb-12 opacity-30" />

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {/* Info Column 1: Email */}
        <div className="glass-panel rounded-xl p-5 flex items-center gap-4 hover:border-white/10 transition-colors duration-300">
          <div className="p-3 rounded-lg bg-white/5 border border-white/5">
            <Mail className="w-5 h-5 text-white/70" />
          </div>
          <div>
            <span className="text-[10px] tracking-widest font-mono text-gray-500 block uppercase">SECURE_MAIL</span>
            <a href="mailto:jogishwara.a@gmail.com" className="text-sm font-medium text-white hover:text-gray-300 transition-colors duration-300">
              jogishwara.a@gmail.com
            </a>
          </div>
        </div>

        {/* Info Column 2: Location */}
        <div className="glass-panel rounded-xl p-5 flex items-center gap-4 hover:border-white/10 transition-colors duration-300">
          <div className="p-3 rounded-lg bg-white/5 border border-white/5">
            <MapPin className="w-5 h-5 text-white/70" />
          </div>
          <div>
            <span className="text-[10px] tracking-widest font-mono text-gray-500 block uppercase">ORIGIN_LOC</span>
            <span className="text-sm font-medium text-white">
              Surabaya, Jawa Timur
            </span>
          </div>
        </div>

        {/* Info Column 3: Links */}
        <div className="glass-panel rounded-xl p-5 hover:border-white/10 transition-colors duration-300 flex flex-col justify-between">
          <div className="flex items-center gap-4 mb-4 border-b border-white/5 pb-3">
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
              <Terminal className="w-4 h-4 text-white/70" />
            </div>
            <div>
              <span className="text-[10px] tracking-widest font-mono text-gray-500 block uppercase">COMM_LINKS</span>
              <span className="text-sm font-medium text-white uppercase tracking-wider">External Vectors</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {/* GitHub */}
            <a
              href="https://github.com/jogishwara"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-xs text-gray-400 hover:text-white transition-colors duration-300 group"
            >
              <div className="p-1.5 rounded bg-white/5 border border-white/5 group-hover:border-white/20 transition-all duration-300">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </div>
              <div>
                <span className="text-[8px] font-mono text-gray-500 block uppercase">GITHUB</span>
                <span className="font-mono text-[10px] tracking-wider text-gray-300 group-hover:text-white">@jogishwara</span>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-xs text-gray-400 hover:text-white transition-colors duration-300 group"
            >
              <div className="p-1.5 rounded bg-white/5 border border-white/5 group-hover:border-white/20 transition-all duration-300">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </div>
              <div>
                <span className="text-[8px] font-mono text-gray-500 block uppercase">LINKEDIN</span>
                <span className="font-mono text-[10px] tracking-wider text-gray-300 group-hover:text-white">Gusti Jogishwara</span>
              </div>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/jogishwara"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-xs text-gray-400 hover:text-white transition-colors duration-300 group"
            >
              <div className="p-1.5 rounded bg-white/5 border border-white/5 group-hover:border-white/20 transition-all duration-300">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </div>
              <div>
                <span className="text-[8px] font-mono text-gray-500 block uppercase">INSTAGRAM</span>
                <span className="font-mono text-[10px] tracking-wider text-gray-300 group-hover:text-white">@jogishwara</span>
              </div>
            </a>

            {/* Discord */}
            <a
              href="https://discord.gg/xavieu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-xs text-gray-400 hover:text-white transition-colors duration-300 group"
            >
              <div className="p-1.5 rounded bg-white/5 border border-white/5 group-hover:border-white/20 transition-all duration-300">
                <svg viewBox="0 0 127.14 96.36" fill="currentColor" className="w-3.5 h-3.5">
                  <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.5-5c.88-.65,1.72-1.34,2.51-2a75.58,75.58,0,0,0,73,0c.79.71,1.63,1.4,2.51,2a68.43,68.43,0,0,1-10.5,5A77.7,77.7,0,0,0,102,96.36a105.73,105.73,0,0,0,31-18.83C130.66,50.22,124.63,27.34,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z"/>
                </svg>
              </div>
              <div>
                <span className="text-[8px] font-mono text-gray-500 block uppercase">DISCORD</span>
                <span className="font-mono text-[10px] tracking-wider text-gray-300 group-hover:text-white">xavieu</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Info Bar */}
      <div className="flex flex-col items-center justify-center gap-4 text-center mt-16">
        {/* Tiny Abstract Liquid Glass Icon (Inspired by Stitch's nose/ears shape) */}
        <div className="relative flex items-center justify-center w-8 h-8 rounded-full border border-white/5 bg-white/2">
          <svg viewBox="0 0 100 100" className="w-5 h-5 text-white/40">
            {/* Minimal nose shape */}
            <path d="M 35,50 C 35,40 65,40 65,50 C 65,60 35,60 35,50 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="50" cy="50" r="3" fill="currentColor" />
          </svg>
          <div className="absolute inset-0 rounded-full bg-white/5 blur-xs" />
        </div>

        {/* System Subtext */}
        <p className="font-serif italic text-xs text-gray-500">
          System fully optimized. Portfolio Framework v1.0
        </p>

        <p className="text-[9px] font-mono text-gray-600 tracking-wider uppercase mt-2">
          &copy; {new Date().getFullYear()} Gusti Jogishwara Adji. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
