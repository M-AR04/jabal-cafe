'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TranslationSchema } from '@/lib/translations';
import { Wifi, BatteryCharging, Car, Accessibility, Briefcase, BookOpen, GlassWater } from 'lucide-react';

interface AboutProps {
  t: TranslationSchema;
}

export const About: React.FC<AboutProps> = ({ t }) => {
  const iconFeatures = [
    { icon: Wifi, label: t.features.wifi },
    { icon: BatteryCharging, label: t.features.outlets },
    { icon: Car, label: t.features.parking },
    { icon: Accessibility, label: t.features.accessibility },
  ];

  const conceptCards = [
    { icon: BookOpen, title: t.about.studyTitle, desc: t.about.studyDesc },
    { icon: Briefcase, title: t.about.businessTitle, desc: t.about.businessDesc },
    { icon: GlassWater, title: t.about.vibesTitle, desc: t.about.vibesDesc },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" as const } 
    }
  };

  return (
    <section id="about" className="relative bg-soft-black py-24 md:py-32 overflow-hidden">
      
      {/* Ambient decorative subtle gold glow in corner */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold-accent/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top Intro Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col"
          >
            <span className="text-gold-accent font-sans text-sm uppercase tracking-[0.3em] mb-3 font-semibold">
              {t.about.title}
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight text-white">
              {t.about.heading}
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col justify-center text-white/70 font-sans font-light text-lg leading-relaxed gap-6 mt-2 lg:mt-6"
          >
            <p>{t.about.desc1}</p>
            <p>{t.about.desc2}</p>
          </motion.div>
        </div>

        {/* Concept Grid (Study, Business, Vibes) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24"
        >
          {conceptCards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass p-8 rounded-xl flex flex-col items-start border border-white/5 relative overflow-hidden group hover:border-gold-primary/30 hover:bg-coal-dark transition-all duration-500"
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-gold-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="p-3 bg-gold-accent/10 rounded-lg mb-6 text-gold-accent group-hover:scale-110 group-hover:bg-gold-accent group-hover:text-soft-black transition-all duration-500">
                <card.icon className="w-7 h-7" />
              </div>
              <h3 className="font-display text-xl md:text-2xl font-semibold text-white mb-3 tracking-wide">
                {card.title}
              </h3>
              <p className="font-sans text-white/60 text-base font-light leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Icons Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="border-y border-white/10 py-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {iconFeatures.map((feat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="p-4 border border-white/10 rounded-full text-white/40 mb-4 group-hover:border-gold-accent group-hover:text-gold-accent transition-all duration-500 bg-coal-dark/50">
                  <feat.icon className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <span className="font-sans text-sm uppercase tracking-widest text-white/70 group-hover:text-white transition-colors">
                  {feat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
