/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative selection:bg-neon-cyan selection:text-dark-deep">
      {/* Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-neon-purple rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-900/40 rounded-full blur-[150px]" />
        <div className="absolute -bottom-24 -right-24 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[120px]" />
      </div>

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple z-[100] origin-left"
        style={{ scaleX }}
      />
      
      {/* Dynamic scanline effect */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
      
      <Navigation />
      
      <main>
        <Hero />
        <About />
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <Skills />
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <Projects />
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <Experience />
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <Education />
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <Contact />
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      </main>
      
      <Footer />
      <Chatbot />
    </div>
  );
}
