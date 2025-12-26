
import { Project, PricingPlan, Feature } from './types.ts';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Cafe Pro Ordering System',
    link: 'https://junaidameer-cafe.vercel.app',
    tag: 'Hospitality',
    description: 'Transform your menu into a revenue machine. Customers order instantly via QR, saving you time and staff costs.'
  },
  {
    id: '2',
    title: 'SaaS Finance Dashboard',
    link: 'https://junaidameer-finance.vercel.app',
    tag: 'Personal Finance',
    description: 'Stop losing track of your cash. This tool helps you record every spend, track daily expenses, and hit your saving goals effortlessly.'
  },
  {
    id: '3',
    title: 'Conversion Portfolio',
    link: 'https://junaidameer-portfolio.vercel.app',
    tag: 'Professional Growth',
    description: 'A website is your 24/7 salesman. It has a much bigger impact than a boring CV and helps you stand out in competitive markets.'
  },
  {
    id: '4',
    title: 'Dev Meta-Previewer',
    link: 'https://junaidameer-tools.vercel.app',
    tag: 'Utility Tool',
    description: 'A specialized tool for social media optimization. See how your brand looks before you go live.'
  }
];

export const FEATURES: Feature[] = [
  {
    title: 'Unbeatable Local Prices',
    description: 'Get international agency-quality web apps at a fraction of the cost. High-tier code that fits your budget perfectly.',
    icon: 'Brain'
  },
  {
    title: 'Maximum Impact',
    description: 'I build apps that act as your digital assets. Whether it is tracking finance or winning jobs, my tools deliver results.',
    icon: 'Zap'
  },
  {
    title: 'Premium Quality Code',
    description: 'Built with the latest tech stack (React 19). Fast, secure, and mobile-friendly by default. No generic templates.',
    icon: 'Cpu'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Personal Portfolio',
    price: 'Rs. 1,499',
    originalPrice: 'Rs. 3,500',
    description: 'A professional website has a 10x better impact than a boring CV. Stand out from the crowd and prove your skills live.',
    features: ['Better Impact than CV', 'Stand Out from Crowds', 'SEO Supercharged', 'Direct WhatsApp Link', 'Fast Hosting Setup'],
    cta: 'Get This Offer',
  },
  {
    name: 'Custom Finance Tool',
    price: 'Rs. 999',
    originalPrice: 'Rs. 2,500',
    description: 'Take full control of your money. Easily record daily spends, track budgets, and manage your personal finance like a pro.',
    features: ['Record Daily Spends', 'Track Saving Goals', 'Mobile-First UI', 'Secure Data Storage', 'Automatic Calculations'],
    cta: 'Get it Now',
    highlighted: true
  },
  {
    name: 'Custom Web App',
    price: 'Custom',
    description: 'The ultimate business asset. From E-commerce to complex Dashboards. We build your vision from scratch.',
    features: ['Full App Development', 'Fully Working ', 'Free Domain and Hosting', 'Scale-Ready Server', 'Dedicated Support'],
    cta: 'Get Custom Service',
    isCustom: true
  }
];
