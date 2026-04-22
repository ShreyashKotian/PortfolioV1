import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data/resume';
import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 responsive-container">
      <div className="flex flex-col mb-16">
        <span className="section-label">// EXPERIENCE</span>
        <h2 className="sub-heading mb-4">Career <span className="text-neon-purple">Vector</span></h2>
        <div className="h-[2px] w-24 sm:w-48 bg-neon-purple" />
      </div>

      <div className="space-y-8 sm:space-y-12">
        {resumeData.experience.map((exp, i) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative grid lg:grid-cols-12 gap-8 bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 p-6 sm:p-10 rounded-3xl transition-all duration-500"
          >
            <div className="lg:col-span-4">
              <h3 className="text-[10px] font-mono text-neon-purple uppercase tracking-[0.3em] mb-4 opacity-80">{exp.duration}</h3>
              <h4 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-2">{exp.company}</h4>
              <p className="text-neon-cyan text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase">{exp.role}</p>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-6">
              <ul className="space-y-4">
                {exp.highlights.map((point, j) => (
                  <li key={j} className="text-slate-400 text-sm sm:text-base leading-relaxed border-l-2 border-white/10 pl-6 group-hover:border-neon-purple/50 transition-colors">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
