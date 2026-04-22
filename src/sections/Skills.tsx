import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data/resume';

const SkillProgress = ({ title, percentage, color }: { title: string; percentage: number; color: string }) => (
  <div className="mb-6">
    <div className="flex justify-between text-[11px] mb-2 font-mono uppercase tracking-widest text-slate-400">
      <span className="flex items-center gap-2">
        <span className={`w-1.5 h-1.5 rounded-full bg-${color} shadow-[0_0_8px_currentColor]`} />
        {title}
      </span>
      <span className={`text-${color}`}>{percentage}%</span>
    </div>
    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-[1px]">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className={`h-full bg-${color} rounded-full`} 
      />
    </div>
  </div>
);

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 responsive-container">
      <div className="grid lg:grid-cols-12 gap-12 sm:gap-16">
        <div className="lg:col-span-12">
          <span className="section-label">// TECH STACK</span>
          <h2 className="sub-heading mb-6">Technical <span className="text-neon-purple">Arsenal</span></h2>
          <p className="text-slate-400 max-w-2xl text-lg font-medium">Core proficiencies mapped across the development lifecycle.</p>
        </div>

        <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-10">
          <h3 className="text-[10px] uppercase tracking-[0.4em] font-mono mb-10 text-slate-500">Performance Metrics</h3>
          <div className="space-y-2">
            <SkillProgress title="MERN Stack Development" percentage={95} color="neon-cyan" />
            <SkillProgress title="AI / Deep Learning" percentage={82} color="neon-purple" />
            <SkillProgress title="Python / OCR / NLP" percentage={75} color="neon-cyan" />
            <SkillProgress title="Core Computer Science" percentage={88} color="neon-purple" />
            <SkillProgress title="DevOps & Deployment" percentage={70} color="neon-cyan" />
          </div>
        </div>

        <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
          <div className="glass-card flex flex-col justify-center items-center relative overflow-hidden group min-h-[250px]">
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_#00f2ff_1px,_transparent_1px)] bg-[size:15px_15px]"></div>
            <div className="z-10 text-center p-4">
              <div className="w-20 h-20 sm:w-24 h-24 border-2 border-neon-cyan/30 rounded-full flex items-center justify-center animate-pulse mb-6 mx-auto">
                <div className="w-14 h-14 sm:w-16 h-16 border border-neon-purple/40 rounded-full animate-spin"></div>
              </div>
              <p className="text-xs font-mono text-neon-cyan uppercase tracking-widest mb-4">Core 3D Matrix</p>
              <p className="text-slate-400 italic text-[11px] sm:text-sm px-4">"Converting complex logic into premium digital experiences."</p>
            </div>
          </div>
          
          <div className="glass-card flex flex-wrap gap-2 content-start">
            <p className="w-full text-[10px] uppercase tracking-widest text-slate-500 font-mono mb-4">Frameworks & Tools</p>
            <div className="flex flex-wrap gap-2">
              {[...resumeData.skills.frontend, ...resumeData.skills.tools, "Redux", "Tailwind"].map(s => (
                <span key={s} className="px-3 py-1 bg-white/5 rounded text-[10px] font-mono text-slate-400 border border-white/5 transition-colors hover:border-white/20">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
