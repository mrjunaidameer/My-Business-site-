
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Mail, Send, User, Briefcase, MessageSquare, Sparkles, PhoneCall } from 'lucide-react';

const Contact: React.FC = () => {
  const [mode, setMode] = useState<'email' | 'whatsapp'>('whatsapp');
  const [waMessage, setWaMessage] = useState('');
  const [emailData, setEmailData] = useState({ name: '', type: 'SaaS Platform', message: '' });

  const handleWhatsApp = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const finalMessage = waMessage.trim() 
      ? encodeURIComponent(waMessage) 
      : encodeURIComponent("Hi Junaid! I visited your agency and I'm ready to start a project. Can we talk?");
    window.open(`https://wa.me/923058333729?text=${finalMessage}`, '_blank');
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Inquiry from ${emailData.name}`);
    const body = encodeURIComponent(`Name: ${emailData.name}\nProject: ${emailData.type}\n\nMessage:\n${emailData.message}`);
    window.location.href = `mailto:junaidameerff2@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-600/10 blur-[150px] rounded-full"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-blue-500 font-black text-sm uppercase tracking-[0.4em] mb-4">
              <PhoneCall size={16} /> Contact Me
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              Let's Build Your <span className="text-blue-500">Success</span>
            </h2>
            <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto leading-relaxed font-medium">
              Don't leave your brand to chance. Reach out now and let's create something extraordinary.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-[3rem] p-5 md:p-10 backdrop-blur-xl shadow-2xl">
            <div className="flex justify-center mb-12">
              <div className="p-1.5 bg-slate-950 rounded-2xl flex gap-1 border border-slate-800 w-full max-w-sm">
                <button
                  onClick={() => setMode('whatsapp')}
                  className={`flex-1 py-4 rounded-xl flex items-center justify-center gap-2 text-xs md:text-sm font-black transition-all ${
                    mode === 'whatsapp' ? 'bg-green-600 text-white shadow-lg shadow-green-600/20' : 'text-slate-500 hover:text-white'
                  }`}
                >
                  <MessageCircle size={20} />
                  WhatsApp
                </button>
                <button
                  onClick={() => setMode('email')}
                  className={`flex-1 py-4 rounded-xl flex items-center justify-center gap-2 text-xs md:text-sm font-black transition-all ${
                    mode === 'email' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 hover:text-white'
                  }`}
                >
                  <Mail size={20} />
                  Email
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {mode === 'whatsapp' ? (
                <motion.div
                  key="whatsapp-content"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-950/80 p-6 md:p-8 rounded-[2rem] border border-slate-800">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500">
                        <MessageCircle size={32} />
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-white">Direct WhatsApp</h3>
                        <p className="text-green-500/80 text-xs font-bold uppercase tracking-widest mt-1">Response in under 10 minutes</p>
                      </div>
                    </div>
                    
                    <form onSubmit={handleWhatsApp} className="space-y-4">
                      <textarea 
                        value={waMessage}
                        onChange={(e) => setWaMessage(e.target.value)}
                        placeholder="I want to Get a Custom Ai chat bot ......."
                        className="w-full h-32 md:h-40 px-6 py-5 bg-slate-900 border border-slate-800 rounded-2xl text-white focus:outline-none focus:border-green-500 transition-all resize-none font-medium"
                      ></textarea>
                      
                      <button
                        type="submit"
                        className="w-full py-5 bg-green-600 hover:bg-green-500 text-white font-black text-xl rounded-2xl flex items-center justify-center gap-3 shadow-2xl shadow-green-600/30 transition-all hover:scale-[1.01] active:scale-95"
                      >
                        Start Chat Now
                        <Send size={24} />
                      </button>
                    </form>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="email-form"
                  onSubmit={handleEmailSubmit}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest px-1">Full Name</label>
                    <div className="relative">
                      <User size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600" />
                      <input 
                        required
                        type="text" 
                        value={emailData.name}
                        onChange={(e) => setEmailData({...emailData, name: e.target.value})}
                        placeholder="e.g. Junaid Ameer"
                        className="w-full pl-14 pr-6 py-5 bg-slate-950 border border-slate-800 rounded-2xl text-white focus:outline-none focus:border-blue-500 transition-all font-medium"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest px-1">Project Category</label>
                    <div className="relative">
                      <Briefcase size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600" />
                      <select 
                        value={emailData.type}
                        onChange={(e) => setEmailData({...emailData, type: e.target.value})}
                        className="w-full pl-14 pr-6 py-5 bg-slate-950 border border-slate-800 rounded-2xl text-white focus:outline-none focus:border-blue-500 transition-all appearance-none font-medium"
                      >
                        <option>Business Tool</option>
                        <option>E-commerce App</option>
                        <option>SaaS Platform</option>
                        <option>Personal Portfolio</option>
                      </select>
                    </div>
                  </div>
                  <div className="md:col-span-2 space-y-3">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest px-1">How can I help you grow?</label>
                    <div className="relative">
                      <MessageSquare size={18} className="absolute left-6 top-6 text-slate-600" />
                      <textarea 
                        required
                        value={emailData.message}
                        onChange={(e) => setEmailData({...emailData, message: e.target.value})}
                        placeholder="Tell me about your business goal..."
                        className="w-full h-32 pl-14 pr-6 py-5 bg-slate-950 border border-slate-800 rounded-2xl text-white focus:outline-none focus:border-blue-500 transition-all resize-none font-medium"
                      ></textarea>
                    </div>
                  </div>
                  <div className="md:col-span-2 mt-4">
                    <button 
                      type="submit"
                      className="w-full py-5 cyber-gradient text-white font-black text-xl rounded-2xl flex items-center justify-center gap-3 shadow-2xl shadow-blue-600/30 hover:scale-[1.01] transition-all"
                    >
                      Send Detailed Inquiry
                      <Mail size={20} />
                    </button>
                    <p className="mt-4 text-center text-slate-500 text-xs font-bold uppercase tracking-widest">
                      Direct Email: junaidameerff2@gmail.com
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
