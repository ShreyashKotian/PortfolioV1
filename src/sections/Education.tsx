import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data/resume';
import { GraduationCap, Award } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-24 sm:py-32 responsive-container">
      <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-16 md:gap-24">
        <div className="lg:col-span-12">
           <span className="section-label">// CREDENTIALS</span>
           <h2 className="sub-heading mb-12">Academic & Validated</h2>
        </div>

        <div className="lg:col-span-7">
          <span className="section-label mb-6">Academic Foundation</span>
          <div className="space-y-4">
            {resumeData.education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col transition-all hover:bg-white/10"
              >
                <span className="text-[10px] font-mono text-neon-cyan uppercase tracking-widest mb-2">{edu.year}</span>
                <h3 className="text-xl font-black text-slate-100 uppercase tracking-tight mb-1">{edu.degree}</h3>
                <p className="text-slate-500 text-sm font-medium">{edu.institution}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
           <span className="section-label mb-6">Certifications</span>
          <div className="space-y-4">
            {resumeData.certifications.map((cert, i) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-center gap-6 group hover:bg-white/10 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-neon-purple/20 flex items-center justify-center shrink-0 border border-neon-purple/30 group-hover:bg-neon-purple transition-all">
                  <Award className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-100 uppercase tracking-tight">{cert.split(' – ')[0]}</h3>
                  <p className="text-[10px] text-neon-purple uppercase tracking-[0.2em] font-mono mt-1">{cert.split(' – ')[1]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
