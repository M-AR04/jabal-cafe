'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Logo } from './Logo';
import { TranslationSchema } from '@/lib/translations';
import { ArrowUpRight, ShoppingBag, Smartphone } from 'lucide-react';

// Custom inline robust SVG icons for Socials to ensure seamless compilations
const FacebookSVG = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeSVG = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

interface FooterProps {
  t: TranslationSchema;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    {
      name: "Facebook",
      icon: FacebookSVG,
      url: "https://web.facebook.com/Cafe.Jabal/",
      handle: "@Cafe.Jabal",
      color: "hover:border-blue-500/30 hover:bg-blue-500/5",
    },
    {
      name: "YouTube",
      icon: YoutubeSVG,
      url: "https://www.youtube.com/@jabalrestocafe",
      handle: "@jabalrestocafe",
      color: "hover:border-red-500/30 hover:bg-red-500/5",
    }
  ];

  return (
    <footer className="relative bg-coal-dark border-t border-white/5 pt-20 pb-10 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top Block: Apps ecosystem & Social Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/5">
          
          {/* Left: Ordering ecosystem Apps integration */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gold-accent/10 rounded-lg text-gold-accent">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h3 className="text-gold-accent font-sans text-xs uppercase tracking-[0.3em] font-bold">
                {t.footer.appsTitle}
              </h3>
            </div>
            
            <h4 className="font-display text-3xl font-bold text-white mb-4 tracking-wide">
              Experience Jabal Anywhere
            </h4>
            <p className="font-sans text-white/60 font-light text-base leading-relaxed mb-8 max-w-md">
              {t.footer.appsDesc}
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Talabat direct */}
              <a 
                href="https://www.talabat.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 bg-orange-600 hover:bg-orange-500 text-white px-6 py-4 rounded-xl font-sans font-bold text-sm uppercase tracking-wider shadow-lg shadow-orange-600/10 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-[radial-gradient(circle_at_center,_white_0%,_transparent_60%)] transition-opacity" />
                <ShoppingBag className="w-5 h-5" />
                <span>{t.footer.talabat}</span>
                <ArrowUpRight className="w-4 h-4 text-white/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              {/* Google Play Placeholder */}
              <a 
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 border border-white/10 hover:border-white/30 bg-soft-black hover:bg-coal-light px-6 py-4 rounded-xl font-sans font-bold text-sm uppercase tracking-wider transition-all duration-300"
              >
                <Smartphone className="w-5 h-5 text-gold-accent" />
                <div className="text-left flex flex-col leading-tight">
                  <span className="text-[9px] text-white/50 uppercase font-light tracking-widest">GET IT ON</span>
                  <span className="text-xs font-bold tracking-wide">Google Play App</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Luxury Cinematic Social Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 self-center">
            {socials.map((soc, index) => (
              <motion.a
                key={index}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`glass group flex flex-col justify-between p-8 rounded-2xl h-[220px] border border-white/5 transition-all duration-500 relative overflow-hidden ${soc.color}`}
              >
                {/* Background vector elements for card luxury look */}
                <div className="absolute right-[-20px] bottom-[-20px] text-white/[0.02] group-hover:text-white/[0.04] transition-all duration-500 group-hover:scale-110">
                  <soc.icon className="w-40 h-40 stroke-[1]" />
                </div>

                <div className="flex justify-between items-start relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-gold-accent/30 transition-colors">
                    <soc.icon className="w-6 h-6 text-white group-hover:text-gold-accent transition-colors" />
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-gold-accent/10 border border-gold-accent/20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[9px] font-bold uppercase text-gold-accent tracking-widest">Visit</span>
                    <ArrowUpRight className="w-3 h-3 text-gold-accent" />
                  </div>
                </div>

                <div className="relative z-10">
                  <h5 className="font-display text-xl font-bold text-white mb-1 tracking-wide">{soc.name}</h5>
                  <p className="font-sans text-sm text-white/40 font-mono tracking-wide group-hover:text-gold-accent/70 transition-colors">
                    {soc.handle}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

        </div>

        {/* Bottom Core branding & legal rights */}
        <div className="pt-12 flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Mini Brand Logo */}
          <div className="flex items-center gap-4 select-none" onClick={handleScrollTop}>
            <Logo className="w-10 h-10 cursor-pointer opacity-80 hover:opacity-100 transition-opacity" />
            <span className="font-display font-bold tracking-widest text-lg text-white">
              JABAL
            </span>
          </div>

          {/* Rights label */}
          <p className="font-sans text-white/40 text-xs tracking-widest text-center font-medium uppercase">
            {t.footer.rights}
          </p>

          {/* Back to top arrow toggle button */}
          <button 
            onClick={handleScrollTop}
            className="text-gold-accent font-sans text-xs font-bold uppercase tracking-[0.25em] flex items-center gap-2 group outline-none hover:text-white transition-colors"
          >
            <span>TOP</span>
            <motion.span 
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-lg group-hover:text-white"
            >
              ↑
            </motion.span>
          </button>
        </div>

      </div>
    </footer>
  );
};
