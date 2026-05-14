'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Pattern } from '@/components/Pattern';
import { About } from '@/components/About';
import { Menu } from '@/components/Menu';
import { BookingSystem } from '@/components/BookingSystem';
import { Features } from '@/components/Features';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { translations, Language } from '@/lib/translations';

export default function Home() {
  const [lang, setLang] = useState<Language>('en');
  const t = translations[lang];
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  // Automatically update document layout direction
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [dir, lang]);

  return (
    <div className={`w-full min-h-screen bg-soft-black relative overflow-x-hidden transition-all duration-500 ${dir === 'rtl' ? 'font-sans' : ''}`}>
      
      {/* Premium Navbar */}
      <Navbar lang={lang} setLang={setLang} t={t} />

      {/* Full-screen cinematic Hero */}
      <Hero t={t} />

      {/* Repeating Gold Geometric Divider */}
      <Pattern className="opacity-80 border-t border-b border-gold-accent/20 bg-soft-black" height={36} />

      {/* Brand Story Narrative */}
      <About t={t} />

      {/* High fidelity Culinary interactive Menu */}
      <Menu t={t} />

      {/* Repeating Gold Geometric Divider */}
      <Pattern className="opacity-80 border-t border-b border-gold-accent/20 bg-coal-dark" height={36} />

      {/* State-rich Private Meeting Room Booking System */}
      <BookingSystem t={t} dir={dir} />

      {/* Amenities and Tech Specs Matrix */}
      <Features t={t} />

      {/* Verified Flagship Address & Operations */}
      <Contact t={t} />

      {/* Premium Digital Integrations & Socials */}
      <Footer t={t} />

    </div>
  );
}
