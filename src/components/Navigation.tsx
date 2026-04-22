import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { resumeData } from '../data/resume';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: '01', name: 'Home', href: '#hero' },
    { id: '02', name: 'About', href: '#about' },
    { id: '03', name: 'Skills', href: '#skills' },
    { id: '04', name: 'Work', href: '#projects' },
    { id: '05', name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark-deep/80 backdrop-blur-lg border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-end">
        <div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-tighter"
          >
            <span className="text-neon-cyan">SK</span><span className="text-white">.DEV</span>
          </motion.div>
          <p className="text-[10px] uppercase tracking-[0.3em] opacity-40 font-mono mt-1">Portfolio v1.0.4</p>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="group flex flex-col"
            >
              <span className="text-[9px] font-mono text-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity mb-0.5">{link.id}</span>
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-slate-400 group-hover:text-white transition-colors">{link.name}</span>
            </motion.a>
          ))}
        </div>

        <div className="hidden md:flex flex-col items-end">
          <p className="text-[11px] opacity-70">Thane, MH</p>
          <p className="text-[11px] font-mono text-neon-cyan">19.2183° N, 72.9781° E</p>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-300 self-center" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-10 flex flex-col gap-6 items-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="group flex flex-col items-center"
                >
                  <span className="text-[10px] font-mono text-neon-cyan mb-1">{link.id}</span>
                  <span className="text-2xl font-black uppercase tracking-widest text-slate-300 hover:text-white transition-colors">{link.name}</span>
                </a>
              ))}
              
              <div className="mt-8 pt-8 border-t border-white/5 w-full flex flex-col items-center gap-4">
                 <p className="text-[10px] uppercase tracking-widest opacity-40 font-mono">System Location</p>
                 <p className="text-sm font-bold text-neon-cyan">19.2183° N, 72.9781° E</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
