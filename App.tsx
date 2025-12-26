
import React, { Suspense, lazy } from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import { Loader2 } from 'lucide-react';

// Lazy load non-critical sections to improve TBT and LCP
const LiveShowcase = lazy(() => import('./components/LiveShowcase.tsx'));
const Features = lazy(() => import('./components/Features.tsx'));
const Pricing = lazy(() => import('./components/Pricing.tsx'));
const Contact = lazy(() => import('./components/Contact.tsx'));
const Footer = lazy(() => import('./components/Footer.tsx'));

const SectionLoader = () => (
  <div className="w-full py-24 flex items-center justify-center bg-slate-950">
    <Loader2 className="text-blue-500 animate-spin" size={32} />
  </div>
);

const App: React.FC = () => {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />
      
      {/* Immediate Content (Critical Path) */}
      <Hero />
      
      {/* Deferred Content (Optimization) */}
      <Suspense fallback={<SectionLoader />}>
        <div className="suspense-fade-in">
          <LiveShowcase />
          <Features />
          <Pricing />
          <Contact />
          <Footer />
        </div>
      </Suspense>

      {/* Background visual grain/noise for texture */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-50"></div>
    </main>
  );
};

export default App;
