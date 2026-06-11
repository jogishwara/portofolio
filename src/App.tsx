import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#030304] text-gray-300 antialiased selection:bg-white/10 selection:text-white">
      {/* Dynamic Ambient Background Highlights */}
      <div className="absolute top-0 left-0 right-0 h-[800px] pointer-events-none overflow-hidden z-0">
        {/* Soft white/silver top glow */}
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-white/[0.02] rounded-full blur-[120px]" />
        {/* Fine grid background accent */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* Floating Navigation */}
      <Navbar />

      {/* Main Structural Portfolio Content */}
      <main className="relative z-10 w-full overflow-hidden">
        {/* Hero Section */}
        <Hero />

        {/* Technical Stack Section */}
        <Skills />

        {/* Selected Projects Section */}
        <Projects />

        {/* Leadership Timeline Section */}
        <Experience />
      </main>

      {/* Footer Details */}
      <Footer />
    </div>
  );
};

export default App;
