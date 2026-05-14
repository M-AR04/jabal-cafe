'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Logo } from './Logo';
import { TranslationSchema } from '@/lib/translations';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  t: TranslationSchema;
}

export const Hero: React.FC<HeroProps> = ({ t }) => {
  return (
    <section id="home" className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      
      {/* Fullscreen Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center parallax-bg transition-transform duration-1000"
        style={{ backgroundImage: `url('/hero-bg.png')` }}
      />
      
      {/* Dark Luxury Overlay Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-soft-black via-soft-black/65 to-soft-black/40" />
      
      {/* Radiant Gold Glow Overlay in the Center */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--color-gold-accent)_0%,_transparent_35%)] opacity-[0.08]" />
      
      {/* Border overlay vignette */}
      <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] pointer-events-none" />

      {/* Content Wrapper */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col items-center text-center">
        
        {/* Animated Premium Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-6"
        >
          <Logo className="w-36 h-36 md:w-48 md:h-48" glow={true} />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="font-display text-5xl md:text-8xl font-extrabold tracking-wider mb-4 uppercase"
        >
          <span className="gold-text-gradient">{t.hero.title}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="font-sans text-lg md:text-2xl font-light tracking-[0.25em] uppercase text-white/90 mb-2"
        >
          {t.hero.subtitle}
        </motion.h2>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
          className="font-display italic text-gold-accent text-xl md:text-3xl tracking-wide mb-12"
        >
          {t.hero.tagline}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full max-w-md mx-auto"
        >
          <a
            href="#menu"
            className="w-full sm:w-auto text-center px-8 py-4 border border-white text-white text-sm font-bold uppercase tracking-widest transition-all duration-500 hover:bg-white hover:text-soft-black hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]"
          >
            {t.hero.btnMenu}
          </a>
          
          <a
            href="#private-rooms"
            className="w-full sm:w-auto text-center px-8 py-4 bg-gradient-to-r from-gold-accent to-gold-primary text-soft-black text-sm font-extrabold uppercase tracking-widest transition-all duration-500 hover:shadow-[0_0_25px_rgba(242,169,0,0.4)] hover:scale-[1.02]"
          >
            {t.hero.btnBook}
          </a>
        </motion.div>
      </div>

      {/* Bottom scroll down indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6, y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-8 flex flex-col items-center cursor-pointer z-10 text-gold-accent"
        onClick={() => {
          const next = document.getElementById('about');
          if (next) next.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
};
