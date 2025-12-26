
import React, { useState } from 'react';
import { Play, Loader2, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MiniBrowserProps {
  url: string;
  title: string;
}

const MiniBrowser: React.FC<MiniBrowserProps> = ({ url, title }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isActivating, setIsActivating] = useState(false);

  const handleActivate = () => {
    setIsActivating(true);
  };

  return (
    <div 
      className="relative w-full aspect-[4/3] rounded-t-xl overflow-hidden bg-slate-900 border border-slate-800 group/browser"
      onMouseEnter={() => !isActivating && setIsActivating(true)}
    >
      {/* Browser Chrome UI */}
      <div className="absolute top-0 left-0 right-0 h-8 bg-slate-800/80 backdrop-blur flex items-center px-4 gap-1.5 z-30 border-b border-slate-700/50">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
        <div className="ml-4 flex-1 h-5 bg-slate-950/50 rounded flex items-center px-3 text-[10px] text-slate-400 overflow-hidden whitespace-nowrap font-mono">
          {url.replace('https://', '')}
        </div>
      </div>

      {/* Content Area */}
      <div className="absolute inset-0 pt-8 bg-slate-950">
        <AnimatePresence mode="wait">
          {!isActivating ? (
            /* Facade Placeholder: Zero Network Cost */
            <motion.div 
              key="facade"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/50 group-hover/browser:bg-slate-900/20 transition-colors"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full"></div>
                <div className="relative w-16 h-16 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-blue-500 group-hover/browser:scale-110 group-hover/browser:bg-blue-600 group-hover/browser:text-white transition-all duration-300">
                  <Play size={24} fill="currentColor" className="ml-1" />
                </div>
              </div>
              <p className="mt-4 text-slate-500 text-[10px] font-bold uppercase tracking-widest group-hover/browser:text-blue-400 transition-colors">
                Hover to Load Live Preview
              </p>
            </motion.div>
          ) : (
            /* The Actual Iframe: Loaded only on demand */
            <motion.div 
              key="iframe-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative w-full h-full"
            >
              {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center z-10 bg-slate-950">
                  <Loader2 size={32} className="text-blue-500 animate-spin" />
                </div>
              )}
              <div className="w-[400%] h-[400%] origin-top-left scale-[0.25]">
                <iframe 
                  src={url} 
                  title={`Live preview of ${title}`}
                  className={`w-full h-full border-none transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                  loading="lazy"
                  onLoad={() => setIsLoaded(true)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Visual Frame Overlay */}
      <div className="absolute inset-0 border border-slate-800 rounded-t-xl pointer-events-none z-40"></div>
    </div>
  );
};

export default MiniBrowser;
