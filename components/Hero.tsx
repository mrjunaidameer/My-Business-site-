
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Globe, Layout, Calendar } from 'lucide-react';

const FloatingOrbs = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
    {[...Array(6)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full bg-orb"
        initial={{ x: `${Math.random() * 100}%`, y: `${Math.random() * 100}%` }}
        animate={{ 
          x: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
          y: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
          opacity: [0.05, 0.15, 0.05]
        }}
        transition={{ duration: 20 + i * 5, repeat: Infinity, ease: "linear" }}
        style={{
          width: `${300 + i * 50}px`,
          height: `${300 + i * 50}px`,
          background: i % 2 === 0 ? 'rgba(37,99,235,0.4)' : 'rgba(124,58,237,0.4)',
        }}
      />
    ))}
  </div>
);

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 bg-slate-950 overflow-hidden">
      <FloatingOrbs />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 lg:px-6 lg:py-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs lg:text-sm font-bold uppercase tracking-widest mb-10"
          >
            <Globe size={14} className="lg:w-4 lg:h-4" /> Available Globally from Bahawalpur
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[6rem] font-bold text-white mb-8 tracking-tight leading-[1.15]"
          >
            I Build <span className="cyber-text-gradient">Custom Web Apps</span> <br className="hidden md:block" />
            That Grow Your Business.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl lg:max-w-4xl mx-auto text-slate-400 text-lg md:text-xl lg:text-[1.45rem] mb-12 leading-relaxed px-4 font-medium"
          >
            Stop using generic templates. Get a custom, high-speed, secure web application designed for conversion and built to win premium clients.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#work"
              className="group w-full sm:w-auto px-10 py-4 lg:px-14 lg:py-6 cyber-gradient rounded-xl text-white font-bold text-lg lg:text-2xl flex items-center justify-center gap-2 shadow-xl hover:scale-105 transition-all"
            >
              View Work
              <Layout size={20} className="lg:w-6 lg:h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto px-10 py-4 lg:px-14 lg:py-6 bg-slate-900 border border-slate-800 rounded-xl text-white font-bold text-lg lg:text-2xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-lg"
            >
              <Calendar size={20} className="lg:w-6 lg:h-6 text-blue-500" />
              Book Strategy Call
            </a>
          </motion.div>

          <div className="mt-16 lg:mt-24 flex flex-wrap justify-center gap-6 md:gap-12 lg:gap-16 opacity-80">
            {['Better Than a CV', '100% Mobile Ready', 'High-Speed Load', 'Security First'].map((text) => (
              <div key={text} className="flex items-center gap-2 text-slate-300 text-sm lg:text-base font-semibold">
                <CheckCircle size={16} className="text-green-500 lg:w-5 lg:h-5" /> {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
