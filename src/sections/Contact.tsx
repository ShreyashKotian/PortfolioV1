import React from 'react';
import { motion } from 'motion/react';
import { useForm, ValidationError } from '@formspree/react';
import { Send, Mail, Linkedin, MapPin, Instagram, Terminal } from 'lucide-react';
import { resumeData } from '../data/resume';

export default function Contact() {
  const [state, handleSubmit] = useForm('mnjloqor');
  const hasErrors = state.errors && (state.errors as any).length > 0;

  return (
    <section id="contact" className="py-24 sm:py-32 responsive-container">
      <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
        <div className="lg:col-span-12 mb-4 sm:mb-8">
          <span className="section-label">// SYSTEM OUTLET</span>
          <h2 className="sub-heading">Let's <span className="text-neon-cyan">Connect</span></h2>
        </div>

        <div className="lg:col-span-5 space-y-10 sm:space-y-12">
          <p className="text-slate-400 text-lg sm:text-xl font-medium leading-relaxed max-w-md">
            Ready to convert complex logic into premium digital experiences. My inbox is monitored and secure.
          </p>
          
          <div className="space-y-6 sm:space-y-8">
            <div className="flex gap-5 sm:gap-6 group">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-neon-cyan/50 transition-all rounded-lg">
                <Mail className="text-neon-cyan" size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-widest opacity-40 mb-1 font-mono">Mail Service</span>
                <a href={`mailto:${resumeData.email}`} className="text-base sm:text-lg font-black uppercase tracking-tight text-white hover:text-neon-cyan transition-colors truncate max-w-[200px] sm:max-w-none">{resumeData.email}</a>
              </div>
            </div>

            <div className="flex gap-5 sm:gap-6 group">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-neon-purple/50 transition-all rounded-lg">
                <Linkedin className="text-neon-purple" size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-widest opacity-40 mb-1 font-mono">Identity Profile</span>
                <a href={`https://${resumeData.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-base sm:text-lg font-black uppercase tracking-tight text-white hover:text-neon-purple transition-colors">LinkedIn Profile</a>
              </div>
            </div>

            <div className="flex gap-5 sm:gap-6 group">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-pink-500/50 transition-all rounded-lg">
                <Instagram className="text-pink-500" size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-widest opacity-40 mb-1 font-mono">Visual Feed</span>
                <a href={`https://${resumeData.instagram}`} target="_blank" rel="noopener noreferrer" className="text-base sm:text-lg font-black uppercase tracking-tight text-white hover:text-pink-500 transition-colors">Instagram</a>
              </div>
            </div>

            <div className="flex gap-5 sm:gap-6 group">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-orange-500/50 transition-all rounded-lg">
                <Terminal className="text-orange-500" size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-widest opacity-40 mb-1 font-mono">Algorithm Score</span>
                <a href={`https://${resumeData.codingNinjas}`} target="_blank" rel="noopener noreferrer" className="text-base sm:text-lg font-black uppercase tracking-tight text-white hover:text-orange-500 transition-colors">Code360 Profile</a>
              </div>
            </div>

            <div className="flex gap-5 sm:gap-6 group">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-neon-cyan/50 transition-all rounded-lg">
                <MapPin className="text-neon-cyan" size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-widest opacity-40 mb-1 font-mono">Location Data</span>
                <p className="text-base sm:text-lg font-black uppercase tracking-tight text-white">{resumeData.location}, IN</p>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7 bg-white/[0.02] border border-white/10 rounded-3xl p-6 sm:p-10 relative overflow-hidden z-10"
        >
          <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-neon-cyan to-neon-purple" />
          <form 
            className="space-y-8" 
            onSubmit={handleSubmit}
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label htmlFor="name" className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Full Name</label>
                <input 
                  required
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="w-full bg-white/5 border-b border-white/10 px-0 py-3 text-slate-100 focus:outline-none focus:border-neon-cyan transition-colors font-medium text-lg"
                  placeholder="John Doe"
                />
                <ValidationError prefix="Name" field="name" errors={state.errors} className="text-xs text-red-500 font-mono" />
              </div>
              <div className="space-y-3">
                <label htmlFor="email" className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Email</label>
                <input 
                  required
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="w-full bg-white/5 border-b border-white/10 px-0 py-3 text-slate-100 focus:outline-none focus:border-neon-cyan transition-colors font-medium text-lg"
                  placeholder="john@example.com"
                />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="text-xs text-red-500 font-mono" />
              </div>
            </div>
            <div className="space-y-3">
              <label htmlFor="message" className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Message</label>
              <textarea 
                required
                id="message"
                name="message"
                rows={4}
                className="w-full bg-white/5 border-b border-white/10 px-0 py-3 text-slate-100 focus:outline-none focus:border-neon-cyan transition-colors resize-none font-medium text-lg"
                placeholder="Type your Requirements here ........."
              />
              <ValidationError prefix="Message" field="message" errors={state.errors} className="text-xs text-red-500 font-mono" />
            </div>
            
            <div className="space-y-4">
              <button 
                type="submit"
                disabled={state.submitting}
                className={`pill-button w-full flex justify-center items-center gap-4 transition-colors ${
                  hasErrors ? 'bg-red-500 text-white' : 
                  state.succeeded ? 'bg-green-500 text-white' : 
                  'bg-neon-cyan text-black hover:bg-white'
                }`}
              >
                {state.submitting ? (
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : hasErrors ? (
                  'TRANSMISSION ERROR'
                ) : state.succeeded ? (
                  'SUCCESS'
                ) : (
                  <>SEND<Send size={16} /></>
                )}
              </button>

              {hasErrors && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                  <p className="text-xs text-red-400 font-mono text-center">
                    Submission failed. Please check your inputs or try again later.
                  </p>
                </div>
              )}
            </div>

            {state.succeeded && (
              <p className="text-xs text-green-400 font-mono text-center mt-4">Thanks for your submission!</p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
