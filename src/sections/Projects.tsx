import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data/resume';
import { ExternalLink, Github, Layers } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 responsive-container">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
        <div>
          <span className="section-label">// SELECTED WORKS</span>
          <h2 className="sub-heading mb-4">Innovation <span className="text-neon-cyan">Showcase</span></h2>
          <p className="text-slate-400 max-w-xl text-lg font-medium leading-relaxed">
            Digital manifestations of AI and full-stack engineering, optimized for scale and performance.
          </p>
        </div>
        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="pill-button border border-white/20 text-white hover:bg-white/10 flex items-center gap-3 w-full md:w-auto"
        >
          GITHUB // ALL WORKS <Github size={14} />
        </a>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {resumeData.projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 sm:p-8 rounded-3xl group flex flex-col hover:bg-white/10 transition-all border-b-2 hover:border-b-neon-cyan duration-500"
          >
            <div className="mb-8">
               <h3 className="text-[10px] uppercase tracking-[0.4em] text-neon-cyan mb-3 font-mono opacity-70">Project {i + 1} // {project.type}</h3>
               <h4 className="text-2xl sm:text-3xl font-black text-slate-100 uppercase tracking-tighter leading-none mb-4 group-hover:text-neon-cyan transition-colors">{project.title}</h4>
               <p className="text-slate-500 text-[13px] sm:text-sm leading-relaxed mb-6 font-medium">
                 {project.description}
               </p>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-auto">
              {project.tech.map((t) => (
                <span key={t} className="text-[9px] font-mono uppercase bg-white/5 px-2 py-1 rounded text-slate-400 border border-white/10">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-6 mt-8 pt-6 border-t border-white/10">
              <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-neon-cyan transition-colors flex items-center gap-2">Details</button>
              <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-neon-cyan transition-colors flex items-center gap-2">Live View <ExternalLink size={10} /></button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
