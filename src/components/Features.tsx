'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TranslationSchema } from '@/lib/translations';
import { Wifi, BatteryCharging, Car, Accessibility, Flame, Tv, Armchair } from 'lucide-react';

interface FeaturesProps {
  t: TranslationSchema;
}

export const Features: React.FC<FeaturesProps> = ({ t }) => {
  const featuresList = [
    { icon: Wifi, label: t.features.wifi },
    { icon: BatteryCharging, label: t.features.outlets },
    { icon: Armchair, label: t.features.indoorOutdoor },
    { icon: Flame, label: t.features.shisha },
    { icon: Tv, label: t.features.sports },
    { icon: Car, label: t.features.parking },
    { icon: Accessibility, label: t.features.accessibility },
  ];

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.08,
        duration: 0.6,
        ease: "easeOut" as const
      }
    })
  };

  return (
    <section id="features" className="relative bg-coal-dark py-24 md:py-32 overflow-hidden border-y border-white/5">
      
      {/* Decorational geometric elements */}
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Heading */}
        <div className="text-center mb-20">
          <span className="text-gold-accent font-sans text-sm uppercase tracking-[0.3em] mb-3 font-semibold block">
            {t.features.title}
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-wide">
            {t.features.subtitle}
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuresList.map((feat, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="glass group relative p-8 rounded-xl overflow-hidden flex flex-col items-center text-center border border-white/5 hover:border-gold-accent/30 hover:bg-coal-light/40 transition-all duration-500"
            >
              {/* Card Hover Shine Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-gold-accent/5 via-transparent to-transparent transition-opacity duration-700 pointer-events-none" />

              {/* Icon Frame */}
              <div className="p-4 border border-gold-primary/20 rounded-xl text-gold-accent group-hover:text-soft-black group-hover:bg-gold-accent transition-all duration-500 mb-6">
                <feat.icon className="w-8 h-8 stroke-[1.5]" />
              </div>

              {/* Label */}
              <h3 className="font-sans text-sm uppercase tracking-widest font-bold text-white/80 group-hover:text-white leading-relaxed">
                {feat.label}
              </h3>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
