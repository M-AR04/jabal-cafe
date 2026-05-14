'use client';

import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Language, TranslationSchema } from '@/lib/translations';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationSchema;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, t }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'ar' : 'en');
  };

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'menu', label: t.nav.menu },
    { id: 'private-rooms', label: t.nav.privateRooms },
    { id: 'features', label: t.nav.features },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-soft-black/85 backdrop-blur-md py-2 border-b border-gold-primary/10 shadow-xl shadow-black/30' 
          : 'bg-gradient-to-b from-soft-black/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Logo Link */}
        <a href="#home" className="group flex items-center gap-3 outline-none">
          <Logo className="w-12 h-12 md:w-14 md:h-14 transition-transform group-hover:scale-105" glow={isScrolled}/>
          <span className="font-display tracking-widest text-xl md:text-2xl font-bold bg-gradient-to-r from-white via-gold-200 to-gold-accent bg-clip-text text-transparent">
            {t.hero.title}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="relative font-sans text-sm uppercase tracking-[0.2em] font-medium text-white/80 hover:text-gold-accent transition-colors group py-2"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Right Actions - Lang switch + CTA */}
        <div className="hidden lg:flex items-center gap-6">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 border border-gold-primary/30 px-4 py-2 rounded-full hover:border-gold-accent text-sm font-sans uppercase tracking-wider hover:bg-gold-accent/10 transition-all duration-300"
          >
            <Globe className="w-4 h-4 text-gold-accent" />
            <span>{lang === 'en' ? 'العربية' : 'English'}</span>
          </button>
          <a
            href="#private-rooms"
            className="bg-gradient-to-r from-gold-accent to-gold-primary text-soft-black px-6 py-2.5 rounded-sm text-sm uppercase tracking-widest font-bold hover:shadow-[0_0_20px_rgba(242,169,0,0.4)] hover:brightness-110 transition-all duration-300"
          >
            {t.hero.btnBook.split(" ")[0] || "Book"}
          </a>
        </div>

        {/* Mobile Action Buttons */}
        <div className="flex lg:hidden items-center gap-4">
          <button
            onClick={toggleLanguage}
            aria-label="Language Toggle"
            className="p-2 border border-gold-primary/20 rounded-full text-gold-accent"
          >
            <Globe className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-white hover:text-gold-accent transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:hidden overflow-hidden bg-coal-dark border-b border-gold-primary/10"
          >
            <div className="px-6 pt-4 pb-8 flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setIsOpen(false)}
                  className="font-sans text-base uppercase tracking-widest font-medium text-white/90 py-2 border-b border-white/5 hover:text-gold-accent transition-colors block"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#private-rooms"
                onClick={() => setIsOpen(false)}
                className="mt-4 w-full text-center bg-gradient-to-r from-gold-accent to-gold-primary text-soft-black py-3 rounded-sm uppercase tracking-widest font-bold"
              >
                {t.hero.btnBook}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
