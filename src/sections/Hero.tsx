import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import HeroScene from '../components/3d/HeroScene';
import { resumeData } from '../data/resume';
import { ChevronDown } from 'lucide-react';

const Typewriter = ({ texts }: { texts: string[] }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === texts[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 75 : 150);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, texts]);

  return (
    <span className="text-neon-cyan min-h-[1.5em] inline-block">
      {texts[index].substring(0, subIndex)}
      <span className="animate-pulse ml-1">|</span>
    </span>
  );
};

export default function Hero() {
  const titles = [
    "MERN Stack Developer",
    "AI/ML Enthusiast",
    "Problem Solver",
    "Software Engineer"
  ];

  return (
    <section id="hero" className="relative h-screen flex flex-col justify-center items-center overflow-hidden">
      <HeroScene />
      
      <div className="relative z-10 text-center px-6 pointer-events-none w-full responsive-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left w-full"
        >
          <span className="section-label">[ Initializing Systems... ]</span>
          <h1 className="massive-heading mb-4">
            <span className="text-slate-100 block">{resumeData.name.split(' ')[0]}</span>
            <span className="text-transparent border-t-2 border-white/10 block mt-2 sm:mt-4 pt-2 sm:pt-4 leading-none" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}>
              {resumeData.name.split(' ')[1]}
            </span>
          </h1>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 sm:gap-6 mt-6 sm:mt-8">
            <div className="text-xl sm:text-2xl md:text-3xl font-sans font-bold tracking-tight text-neon-cyan min-w-[250px] sm:min-w-[300px]">
              <Typewriter texts={titles} />
            </div>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-neon-cyan/50 to-transparent hidden md:block" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-16 flex flex-wrap gap-4 justify-start pointer-events-auto"
        >
          <a
            href="#projects"
            className="pill-button bg-neon-cyan text-black"
          >
            01 // View Projects
          </a>
          <a
            href="#contact"
            className="pill-button border border-white/20 text-white hover:bg-white/10"
          >
            02 // Contact Me
          </a>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
