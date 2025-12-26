
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, CheckCircle } from 'lucide-react';
import { PROJECTS } from '../constants.ts';
import MiniBrowser from './MiniBrowser.tsx';

const LiveShowcase: React.FC = () => {
  return (
    <section id="work" className="py-24 bg-slate-950 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 lg:mb-24">
          <div className="inline-flex items-center gap-2 text-blue-500 font-bold text-sm lg:text-base uppercase tracking-widest mb-4">
            <CheckCircle size={16} className="lg:w-5 lg:h-5" /> Services & Samples
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Real Projects for <span className="text-blue-500">Real Results</span>
          </h2>
          <p className="text-slate-400 text-lg lg:text-xl max-w-2xl lg:max-w-3xl mx-auto">
            Explore these live examples of custom web apps I've built. Every project is unique, fast, and built to solve a specific problem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col h-full rounded-2xl bg-slate-900/50 border border-slate-800 overflow-hidden hover:border-blue-500/50 transition-all shadow-xl group"
            >
              <MiniBrowser url={project.link} title={project.title} />
              
              <div className="p-8 lg:p-10 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-blue-500 text-xs lg:text-sm font-bold uppercase tracking-widest">{project.tag}</span>
                    <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mt-2 tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 lg:p-4 bg-slate-800 rounded-xl text-white hover:bg-blue-600 transition-all"
                  >
                    <ExternalLink size={20} className="lg:w-6 lg:h-6" />
                  </a>
                </div>
                
                <p className="text-slate-400 lg:text-lg mb-8 leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-auto">
                  <a 
                    href={project.link}
                    target="_blank"
                    className="inline-flex items-center gap-2 text-white lg:text-xl font-bold hover:text-blue-400 transition-colors"
                  >
                    Open Live Sample →
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveShowcase;
