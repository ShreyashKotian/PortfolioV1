import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data/resume';
import { Cpu, Database, Layout, BrainCircuit } from 'lucide-react';

export default function About() {
  const cards = [
    { title: 'Frontend', icon: <Layout className="text-neon-cyan" size={18} />, desc: 'Building responsive, scalable web interfaces with React.' },
    { title: 'Backend', icon: <Database className="text-neon-purple" size={18} />, desc: 'Scalable APIs and server-side logic using Node.js & Django.' },
    { title: 'AI/ML', icon: <BrainCircuit className="text-neon-cyan" size={18} />, desc: 'Deep learning models for computer vision and NLP.' },
    { title: 'Problem Solving', icon: <Cpu className="text-neon-purple" size={18} />, desc: 'Strong foundation in DSA and core computer science.' },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 responsive-container">
      <div className="grid lg:grid-cols-12 gap-12 sm:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-12"
        >
          <span className="section-label">// ABOUT ME</span>
          <h2 className="sub-heading mb-8 sm:mb-12">
            Architecting <br/>
            <span className="text-neon-cyan">End-to-End</span> Solutions
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="lg:col-span-7 xl:col-span-8 text-slate-400 text-lg sm:text-xl font-medium leading-relaxed space-y-6 sm:space-y-8"
        >
          {resumeData.summary.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </motion.div>

        <div className="lg:col-span-5 xl:col-span-4 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 p-5 sm:p-6 rounded-2xl flex items-center gap-4 sm:gap-6 group hover:bg-white/10 transition-all cursor-default"
            >
              <div className="shrink-0 w-10 h-10 sm:w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <div>
                <h3 className="font-bold text-slate-100 uppercase tracking-widest text-xs">{card.title}</h3>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-1">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
