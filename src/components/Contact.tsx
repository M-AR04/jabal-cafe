'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TranslationSchema } from '@/lib/translations';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';

interface ContactProps {
  t: TranslationSchema;
}

export const Contact: React.FC<ContactProps> = ({ t }) => {
  const infoItems = [
    {
      icon: MapPin,
      title: t.contact.addressTitle,
      value: t.contact.addressVal,
      subValue: `${t.contact.coverageTitle}: ${t.contact.coverageVal}`,
    },
    {
      icon: Phone,
      title: t.contact.phoneTitle,
      value: "+962 7 7140 0600",
      subValue: "+962 7 7040 0600",
    },
    {
      icon: Mail,
      title: t.contact.emailTitle,
      value: "customerservice@jabal-coffee.com",
      subValue: "press@jabal-coffee.com",
    },
    {
      icon: Clock,
      title: t.contact.hoursTitle,
      value: t.contact.hoursVal,
      subValue: "",
    },
  ];

  return (
    <section id="contact" className="relative bg-soft-black py-24 md:py-32 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row items-start justify-between mb-20 gap-8">
          <div>
            <span className="text-gold-accent font-sans text-sm uppercase tracking-[0.3em] mb-3 font-semibold block">
              {t.nav.contact}
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-wide">
              {t.contact.title}
            </h2>
          </div>
          <p className="font-sans text-white/50 text-lg font-light max-w-md lg:text-right self-end">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Side Contact Info List */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            <div className="space-y-8">
              {infoItems.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  className="flex gap-5"
                >
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-lg border border-gold-primary/20 flex items-center justify-center text-gold-accent bg-coal-light/50">
                      <item.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white/40 font-sans text-[11px] uppercase tracking-widest font-bold mb-1">
                      {item.title}
                    </span>
                    <p className="text-white font-sans font-semibold text-base md:text-lg leading-tight mb-1">
                      {item.value}
                    </p>
                    {item.subValue && (
                      <p className="text-white/50 font-sans font-light text-sm italic">
                        {item.subValue}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Status badge */}
            <div className="mt-12 p-5 rounded-xl border border-green-500/10 bg-green-500/5 flex items-center gap-4 max-w-sm">
              <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 flex-shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-white font-sans font-bold text-sm uppercase tracking-widest">Verified Hub</span>
                <span className="block text-green-400 text-xs font-sans">Fully Operations Operational Today</span>
              </div>
            </div>
          </div>

          {/* Right Side Map Placeholder (Styled Iframe) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 rounded-2xl overflow-hidden relative h-[450px] lg:h-auto shadow-2xl shadow-black/50 border border-white/5"
          >
            {/* Cinematic darkened iframe using filter. (Ein Al Basha, Jordan region) */}
            <iframe 
              title="Jabal Cafe Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13529.337608900817!2d35.827130737466635!3d32.0332092971179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151ca1c9608c34ef%3A0x952638aa0df6ce60!2z2LnZitmGINin2YTYqNin2LTYpw!5e0!3m2!1sar!2sjo!4v1715700000000!5m2!1sen!2sjo" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: "grayscale(1) invert(0.92) contrast(1.2)" }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full scale-[1.01]"
            />
            
            {/* Map Overlay Glow */}
            <div className="absolute inset-0 pointer-events-none border border-white/10 rounded-2xl" />
            <div className="absolute bottom-6 left-6 bg-soft-black/90 backdrop-blur-md border border-gold-accent/30 px-4 py-3 rounded-lg shadow-xl flex items-center gap-3">
              <div className="w-3 h-3 bg-gold-accent rounded-full animate-pulse" />
              <span className="font-sans text-xs font-extrabold text-white uppercase tracking-widest">
                Jabal flagship estate
              </span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
