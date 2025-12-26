
import React from 'react';
import { Github, Instagram, Linkedin, Mail, ArrowUpCircle, Heart, ShieldCheck, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-white pt-20 pb-10 overflow-hidden text-slate-900">
      {/* Subtle top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-200"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2 mb-6 group">
              <div className="w-10 h-10 cyber-gradient rounded-xl flex items-center justify-center text-white shadow-lg">
                <Globe size={20} />
              </div>
              <span className="text-slate-950 font-bold text-2xl tracking-tight">
                JUNAID <span className="text-blue-600">AMEER</span> DIGITAL
              </span>
            </a>
            <p className="text-slate-600 font-medium leading-relaxed mb-8 max-w-sm">
              We build high-impact digital portfolios that help you beat the CV game and custom tools that make managing your finance easy.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Instagram, href: "https://instagram.com/junaidameer_insta" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/junaidameercreative" },
                { icon: Github, href: "https://github.com/mrjunaidameer" }
              ].map((social, idx) => (
                <a 
                  key={idx}
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-white hover:shadow-md transition-all"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 lg:ml-auto">
            <h4 className="text-slate-950 font-bold uppercase text-xs tracking-widest mb-8">Navigation</h4>
            <ul className="space-y-4">
              {[
                { name: 'Services & Samples', href: '#work' },
                { name: 'Launch Pricing', href: '#services' },
                { name: 'Core Process', href: '#features' },
                { name: 'Get in Touch', href: '#contact' }
              ].map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-slate-500 hover:text-blue-600 font-semibold transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-4 lg:ml-auto">
            <h4 className="text-slate-950 font-bold uppercase text-xs tracking-widest mb-8">Direct Contact</h4>
            <div className="space-y-6">
              <a href="mailto:junaidameerff2@gmail.com" className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Email Me</p>
                  <p className="text-slate-700 font-bold">junaidameerff2@gmail.com</p>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Location</p>
                  <p className="text-slate-700 font-bold">Bahawalpur, Pakistan (Available Worldwide)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
            &copy; 2025 Junaid Ameer Digital. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-slate-500 text-sm font-bold bg-slate-50 px-5 py-2 rounded-full border border-slate-100 shadow-sm">
            Built with <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" /> by Junaid
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
