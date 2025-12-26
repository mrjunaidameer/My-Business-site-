
import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Zap, Cpu } from 'lucide-react';
import { FEATURES } from '../constants.ts';

const Features: React.FC = () => {
  const iconMap: any = {
    Brain: Brain,
    Zap: Zap,
    Cpu: Cpu,
  };

  return (
    <section id="features" className="py-24 relative bg-slate-950 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <div className="text-blue-500 font-bold text-sm uppercase tracking-widest mb-4">The Advantage</div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Premium Quality, <span className="text-blue-500">Unbeatable Price</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            I offer a level of quality that no one else provides at these rates. Get enterprise-standard web applications without the enterprise-standard price tag.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => {
            const IconComponent = iconMap[feature.icon] || Zap;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-10 rounded-3xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/30 transition-all flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-8 group-hover:scale-110 transition-transform shadow-lg">
                  <IconComponent size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
