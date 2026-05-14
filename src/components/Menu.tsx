'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TranslationSchema } from '@/lib/translations';
import Image from 'next/image';

interface MenuProps {
  t: TranslationSchema;
}

type MenuCategory = 'coffee' | 'drinks' | 'desserts' | 'food';

export const Menu: React.FC<MenuProps> = ({ t }) => {
  const [activeCat, setActiveCat] = useState<MenuCategory>('coffee');

  const tabs = [
    { id: 'coffee' as MenuCategory, label: t.menu.categoryCoffee },
    { id: 'drinks' as MenuCategory, label: t.menu.categoryDrinks },
    { id: 'desserts' as MenuCategory, label: t.menu.categoryDesserts },
    { id: 'food' as MenuCategory, label: t.menu.categoryFood },
  ];

  const currentItems = t.menu.items[activeCat];

  return (
    <section id="menu" className="relative bg-coal-dark py-24 md:py-32 overflow-hidden">
      
      {/* Ambient Background Accent */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,_rgba(197,168,128,0.04)_0%,_transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold-accent font-sans text-sm uppercase tracking-[0.3em] mb-3 font-semibold"
          >
            {t.nav.menu}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl md:text-5xl font-bold text-white mb-4 tracking-wide"
          >
            {t.menu.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-white/60 text-lg max-w-2xl font-light"
          >
            {t.menu.subtitle}
          </motion.p>

          {/* Buy 1 Get 1 Glowing Banner */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-gold-accent/20 via-gold-primary/20 to-gold-accent/20 border border-gold-accent/40 rounded-full shadow-[0_0_20px_rgba(242,169,0,0.1)]"
          >
            <span className="text-sm md:text-base font-sans font-semibold text-gold-accent tracking-wider uppercase flex items-center gap-2">
              {t.menu.badgeText}
            </span>
          </motion.div>
        </div>

        {/* Interactive Layout: Sidebar Grid Image + The Dynamic Menu Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
          
          {/* Left Column: Artistic Image frame with gold accent border */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 xl:col-span-4 hidden lg:block sticky top-28"
          >
            <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden group shadow-2xl shadow-black">
              <div className="absolute inset-0 border-[10px] border-coal-light z-10" />
              <div className="absolute inset-3 border border-gold-primary/30 z-10 pointer-events-none group-hover:border-gold-accent transition-colors duration-700" />
              <Image 
                src="/gourmet.png" 
                alt="Luxury Plate" 
                fill 
                className="object-cover object-center scale-[1.03] group-hover:scale-[1.08] transition-transform duration-[1500ms] ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-soft-black via-transparent to-transparent z-10" />
              <div className="absolute bottom-8 left-8 right-8 z-20">
                <p className="font-display italic text-white/90 text-lg">{t.hero.tagline}</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Menu Items List and Tabs */}
          <div className="lg:col-span-8 xl:col-span-8 w-full">
            
            {/* Tab Switcher */}
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 md:gap-5 mb-12 pb-4 border-b border-white/5 overflow-x-auto scrollbar-none">
              {tabs.map((tab) => {
                const isActive = activeCat === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveCat(tab.id)}
                    className={`relative whitespace-nowrap px-5 py-3 text-sm md:text-base font-sans uppercase tracking-widest font-semibold transition-all duration-300 outline-none ${
                      isActive ? 'text-gold-accent' : 'text-white/50 hover:text-white'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <motion.div 
                        layoutId="activeMenuTabLine"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-accent"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Menu Item Listing */}
            <div className="min-h-[400px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCat}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 gap-x-12 gap-y-10"
                >
                  {currentItems.map((item, index) => (
                    <motion.div 
                      key={index}
                      className="group relative flex flex-col gap-2"
                    >
                      
                      {/* Item Header: Title, Dotted Line, Price */}
                      <div className="flex items-baseline justify-between w-full gap-4">
                        <div className="flex items-center gap-3 overflow-hidden max-w-[75%]">
                          <h3 className="font-display text-xl md:text-2xl font-semibold text-white group-hover:text-gold-accent transition-colors whitespace-nowrap">
                            {item.name}
                          </h3>
                          {item.bogo && (
                            <span className="bg-red-600/90 text-white text-[10px] md:text-xs font-extrabold uppercase px-2 py-0.5 rounded-full animate-pulse flex-shrink-0 tracking-wider">
                              BOGO
                            </span>
                          )}
                        </div>

                        {/* Styled Dot Leader */}
                        <div className="flex-1 border-b border-dashed border-white/20 h-[1px] self-center group-hover:border-gold-primary/30 transition-colors" />

                        {/* Price */}
                        <span className="font-display text-lg md:text-xl font-bold text-gold-accent flex-shrink-0">
                          {item.price} <span className="text-xs font-sans font-normal text-white/60 ml-0.5">{t.menu.currency}</span>
                        </span>
                      </div>

                      {/* Description */}
                      <p className="font-sans text-sm md:text-base text-white/50 font-light leading-relaxed pr-12 max-w-2xl">
                        {item.desc}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
