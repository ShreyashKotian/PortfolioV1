import React from 'react';
import { resumeData } from '../data/resume';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="py-16 sm:py-24 px-6 bg-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      <div className="responsive-container">
        <div className="grid md:grid-cols-2 gap-12 sm:gap-24 items-end mb-16 sm:mb-24">
          <div className="relative">
            <h2 className="text-[70px] sm:text-[120px] md:text-[200px] leading-none font-black tracking-tighter text-white/5 absolute -bottom-8 sm:-bottom-10 -left-6 sm:-left-10 pointer-events-none select-none uppercase">
              SHREYASH
            </h2>
            <div className="text-3xl sm:text-4xl font-black mb-6 tracking-tighter uppercase relative z-10">
              SK<span className="text-neon-cyan">.</span>
            </div>
            <p className="text-slate-500 text-base sm:text-lg font-medium max-w-sm mb-8 relative z-10">
              Available for full-time roles and high-impact freelance projects. Let's build something exceptional.
            </p>
            <div className="flex flex-wrap gap-4 relative z-10">
              <a href={`https://${resumeData.linkedin}`} target="_blank" rel="noopener noreferrer" className="pill-button border border-white/10 text-white hover:bg-neon-purple hover:text-black">LinkedIn</a>
              <a href={`https://${resumeData.instagram}`} target="_blank" rel="noopener noreferrer" className="pill-button border border-white/10 text-white hover:bg-pink-500 hover:text-black">Instagram</a>
              <a href={`https://${resumeData.codingNinjas}`} target="_blank" rel="noopener noreferrer" className="pill-button border border-white/10 text-white hover:bg-orange-500 hover:text-black">Code360</a>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-6 relative z-10">
            <button 
              onClick={scrollToTop}
              className="w-14 h-14 sm:w-16 sm:h-16 bg-white/5 rounded-full border border-white/10 flex items-center justify-center hover:bg-neon-cyan hover:border-neon-cyan hover:text-black transition-all group"
            >
              <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
            </button>
            <div className="text-left md:text-right">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block mb-1">Local Time</span>
              <p className="text-base sm:text-lg font-black font-mono text-white italic">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} IST
              </p>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-[9px] sm:text-[10px] font-mono text-slate-600 uppercase tracking-[0.4em] text-center sm:text-left">
            © {new Date().getFullYear()} Shreyash Kotian // All Rights Reserved
          </div>
          <div className="text-[9px] sm:text-[10px] font-mono text-slate-600 uppercase tracking-[0.4em]">
            Designed for the Future
          </div>
        </div>
      </div>
    </footer>
  );
}
