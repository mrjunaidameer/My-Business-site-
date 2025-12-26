
import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, AlertCircle, Zap } from 'lucide-react';
import { PRICING_PLANS } from '../constants.ts';

const Pricing: React.FC = () => {
  const handleOrder = (planName: string) => {
    const text = `Hi Junaid! 👋 I just saw your website and I'm really impressed. I'm interested in the "${planName}" package. Can we discuss how to get started?`;
    const message = encodeURIComponent(text);
    window.open(`https://wa.me/923058333729?text=${message}`, '_blank');
  };

  return (
    <section id="services" className="py-24 bg-slate-950 relative">
      <div className="container mx-auto px-6 text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase mb-6">
          <AlertCircle size={14} /> Prices will increase soon!
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
          Low Price <span className="text-blue-500">Launch Offers</span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed mb-4">
          I am offering these special rates for a very limited time to help local businesses grow. Secure your custom site now before the price update.
        </p>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PRICING_PLANS.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`p-8 rounded-2xl flex flex-col transition-all duration-300 ${
              plan.highlighted 
                ? 'bg-blue-600/5 border-2 border-blue-500 shadow-2xl scale-105 z-10' 
                : 'bg-slate-900 border border-slate-800'
            }`}
          >
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-extrabold text-white">{plan.price}</span>
                {plan.originalPrice && (
                  <span className="text-lg text-slate-500 line-through font-medium">{plan.originalPrice}</span>
                )}
              </div>
              <p className="text-slate-400 text-sm">{plan.description}</p>
            </div>

            <div className="space-y-4 mb-10 flex-1">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3 text-slate-300 text-sm font-medium">
                  <Check size={16} className="text-blue-500 shrink-0 mt-0.5" />
                  {feature}
                </div>
              ))}
            </div>

            <button
              onClick={() => handleOrder(plan.name)}
              className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                plan.highlighted 
                  ? 'cyber-gradient text-white shadow-lg' 
                  : 'bg-white text-slate-950 hover:bg-slate-100'
              }`}
            >
              {plan.cta}
              <Zap size={18} />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
