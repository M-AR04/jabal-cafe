'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TranslationSchema } from '@/lib/translations';
import { Calendar as CalendarIcon, Clock, Users, ArrowRight, ArrowLeft, Check, Loader2, Sparkles } from 'lucide-react';

interface BookingProps {
  t: TranslationSchema;
  dir: 'ltr' | 'rtl';
}

export const BookingSystem: React.FC<BookingProps> = ({ t, dir }) => {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [resId, setResId] = useState('');

  // Time slots generator 9am to 1am
  const timeSlots = [
    '09:00 AM', '10:30 AM', '12:00 PM', '01:30 PM', '03:00 PM', 
    '04:30 PM', '06:00 PM', '07:30 PM', '09:00 PM', '10:30 PM', '12:00 AM'
  ];

  // Simple mockup current month days
  const days = Array.from({ length: 21 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });

  const handleGuests = (val: number) => {
    const newVal = guests + val;
    if (newVal >= 1 && newVal <= 10) setGuests(newVal);
  };

  const handleNext = () => {
    if (date && time) setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    setIsSubmitting(true);

    // Create random ID JB-XXXXX
    const random = 'JB-' + Math.floor(10000 + Math.random() * 90000);
    setResId(random);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2200);
  };

  const resetForm = () => {
    setStep(1);
    setDate('');
    setTime('');
    setGuests(2);
    setName('');
    setPhone('');
    setNotes('');
    setIsSuccess(false);
  };

  const formatDisplayDate = (isoString: string) => {
    if (!isoString) return '';
    const dateObj = new Date(isoString);
    return dateObj.toLocaleDateString(dir === 'rtl' ? 'ar-JO' : 'en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const isStep1Valid = !!date && !!time;
  const isStep2Valid = !!name && phone.length >= 6;

  return (
    <section id="private-rooms" className="relative bg-soft-black py-24 md:py-32 overflow-hidden">
      
      {/* Backdrop Cinematic Blur Cover Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none" 
        style={{ backgroundImage: `url('/private-room.png')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-soft-black via-soft-black/90 to-soft-black pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Headers */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold-accent font-sans text-sm uppercase tracking-[0.3em] mb-3 font-semibold">
            {t.nav.privateRooms}
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-5">
            {t.booking.title}
          </h2>
          <p className="font-sans text-white/60 text-lg font-light">
            {t.booking.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Form Panel (Glass) */}
          <div className="lg:col-span-7 w-full">
            <div className="glass rounded-2xl p-6 md:p-10 shadow-2xl border border-white/10 relative overflow-hidden">
              
              {/* Glow top left */}
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-gold-accent/10 rounded-full blur-3xl pointer-events-none" />

              {/* Step Progress indicators */}
              <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-6">
                <div className={`flex items-center gap-3 ${step === 1 ? 'text-gold-accent' : 'text-white/40'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border ${
                    step === 1 ? 'border-gold-accent bg-gold-accent/10' : 'border-white/20'
                  }`}>
                    1
                  </div>
                  <span className="text-sm uppercase font-semibold tracking-wider hidden sm:inline">
                    {t.booking.step1}
                  </span>
                </div>
                
                <div className="flex-1 h-[1px] bg-white/10 mx-6" />

                <div className={`flex items-center gap-3 ${step === 2 ? 'text-gold-accent' : 'text-white/40'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border ${
                    step === 2 ? 'border-gold-accent bg-gold-accent/10' : 'border-white/20'
                  }`}>
                    2
                  </div>
                  <span className="text-sm uppercase font-semibold tracking-wider hidden sm:inline">
                    {t.booking.step2}
                  </span>
                </div>
              </div>

              {/* Interactive Form Step 1 */}
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: dir === 'rtl' ? 50 : -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: dir === 'rtl' ? -50 : 50 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col gap-8"
                  >
                    {/* Interactive Calendar mockup */}
                    <div>
                      <label className="flex items-center gap-2 text-sm uppercase font-semibold tracking-widest text-white/70 mb-4">
                        <CalendarIcon className="w-4 h-4 text-gold-accent" />
                        {t.booking.date}
                      </label>
                      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-white/10 snap-x">
                        {days.map((d, index) => {
                          const iso = d.toISOString().split('T')[0];
                          const isSelected = date === iso;
                          return (
                            <button
                              key={index}
                              type="button"
                              onClick={() => setDate(iso)}
                              className={`snap-start flex flex-col items-center justify-center min-w-[72px] h-24 rounded-xl border transition-all duration-300 ${
                                isSelected 
                                  ? 'bg-gradient-to-b from-gold-accent to-gold-primary border-gold-accent text-soft-black scale-105 shadow-lg shadow-gold-accent/20' 
                                  : 'border-white/10 bg-coal-light/40 hover:border-white/30 text-white'
                              }`}
                            >
                              <span className={`text-xs uppercase tracking-widest ${isSelected ? 'font-bold text-soft-black/80' : 'text-white/40'}`}>
                                {d.toLocaleDateString('en-US', { weekday: 'short' })}
                              </span>
                              <span className="text-2xl font-display font-bold mt-1">{d.getDate()}</span>
                              <span className={`text-[10px] tracking-widest ${isSelected ? 'text-soft-black/70' : 'text-white/40'}`}>
                                {d.toLocaleDateString('en-US', { month: 'short' })}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time Slots Selectable pills */}
                    <div>
                      <label className="flex items-center gap-2 text-sm uppercase font-semibold tracking-widest text-white/70 mb-4">
                        <Clock className="w-4 h-4 text-gold-accent" />
                        {t.booking.time}
                      </label>
                      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                        {timeSlots.map((tSlot, idx) => {
                          const isSelected = time === tSlot;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setTime(tSlot)}
                              className={`py-2.5 rounded-lg border text-center text-xs md:text-sm tracking-wider transition-all duration-300 ${
                                isSelected 
                                  ? 'bg-gold-accent border-gold-accent text-soft-black font-bold' 
                                  : 'border-white/10 bg-coal-light/40 text-white/70 hover:border-white/30 hover:text-white'
                              }`}
                            >
                              {tSlot}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Guest Counter */}
                    <div>
                      <label className="flex items-center gap-2 text-sm uppercase font-semibold tracking-widest text-white/70 mb-4">
                        <Users className="w-4 h-4 text-gold-accent" />
                        {t.booking.guests}
                      </label>
                      <div className="flex items-center gap-6 bg-coal-light/40 border border-white/10 w-fit rounded-xl p-2">
                        <button
                          type="button"
                          onClick={() => handleGuests(-1)}
                          className="w-10 h-10 rounded-lg border border-white/10 hover:border-white/30 hover:bg-white/5 transition flex items-center justify-center text-xl font-bold text-white disabled:opacity-30"
                          disabled={guests <= 1}
                        >
                          -
                        </button>
                        <span className="w-12 text-center text-xl font-display font-bold text-white">
                          {guests}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleGuests(1)}
                          className="w-10 h-10 rounded-lg border border-white/10 hover:border-white/30 hover:bg-white/5 transition flex items-center justify-center text-xl font-bold text-white disabled:opacity-30"
                          disabled={guests >= 10}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Navigation Controls */}
                    <div className="mt-4 border-t border-white/5 pt-8 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={!isStep1Valid}
                        className="flex items-center gap-2 bg-gradient-to-r from-gold-accent to-gold-primary text-soft-black font-bold px-8 py-4 rounded-lg uppercase tracking-widest text-sm disabled:opacity-40 hover:shadow-[0_0_20px_rgba(242,169,0,0.25)] transition-all group"
                      >
                        {t.booking.btnNext}
                        <ArrowRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${dir === 'rtl' ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Interactive Form Step 2 */}
                {step === 2 && (
                  <motion.form
                    key="step2"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, x: dir === 'rtl' ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: dir === 'rtl' ? 50 : -50 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col gap-6"
                  >
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm uppercase font-semibold tracking-widest text-white/70 mb-3">
                        {t.booking.fullName}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-coal-dark/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-gold-accent transition-all duration-300 font-sans placeholder:text-white/20 text-base"
                        placeholder={dir === 'rtl' ? 'مثال: أحمد العلي' : 'e.g. Christopher Nolan'}
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm uppercase font-semibold tracking-widest text-white/70 mb-3">
                        {t.booking.phone}
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-coal-dark/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-gold-accent transition-all duration-300 font-sans placeholder:text-white/20 text-base"
                        placeholder="+962 7X XXX XXXX"
                      />
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-sm uppercase font-semibold tracking-widest text-white/70 mb-3">
                        {t.booking.notes} <span className="text-white/30 italic font-light text-xs">({dir === 'rtl' ? 'اختياري' : 'Optional'})</span>
                      </label>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={3}
                        className="w-full bg-coal-dark/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-gold-accent transition-all duration-300 font-sans placeholder:text-white/20 text-base resize-none"
                        placeholder={t.booking.notesPlaceholder}
                      />
                    </div>

                    {/* Navigation Controls */}
                    <div className="mt-4 border-t border-white/5 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex items-center justify-center gap-2 text-white/60 hover:text-white transition-colors px-6 py-3 uppercase tracking-widest text-sm font-bold order-2 sm:order-1"
                      >
                        <ArrowLeft className={`w-4 h-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
                        {t.booking.btnBack}
                      </button>

                      <button
                        type="submit"
                        disabled={!isStep2Valid || isSubmitting}
                        className="flex items-center justify-center gap-2 bg-gradient-to-r from-gold-accent to-gold-primary text-soft-black font-extrabold px-8 py-4 rounded-lg uppercase tracking-widest text-sm hover:shadow-[0_0_25px_rgba(242,169,0,0.4)] transition-all disabled:opacity-40 order-1 sm:order-2"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>{dir === 'rtl' ? 'جاري الحجز...' : 'Booking...'}</span>
                          </>
                        ) : (
                          <>
                            <Check className="w-5 h-5 stroke-[3]" />
                            {t.booking.btnSubmit}
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </div>

          {/* Right Column Live Preview Card */}
          <div className="lg:col-span-5 w-full sticky top-28">
            <div className="relative p-[1px] rounded-2xl overflow-hidden bg-gradient-to-b from-gold-accent/40 to-white/5 shadow-2xl shadow-black/50">
              
              <div className="bg-coal-dark rounded-[15px] p-8 flex flex-col h-full">
                
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                  <h3 className="text-sm uppercase tracking-[0.2em] font-semibold text-gold-accent">
                    {t.booking.previewTitle}
                  </h3>
                  <Sparkles className="w-4 h-4 text-gold-accent animate-pulse" />
                </div>

                {/* The Content Live Preview */}
                {(!date && !time && !name) ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-20 text-white/30">
                    <CalendarIcon className="w-12 h-12 stroke-[1] opacity-50 mb-4" />
                    <p className="font-sans font-light italic">{t.booking.previewEmpty}</p>
                  </div>
                ) : (
                  <div className="flex flex-col flex-1 justify-between">
                    <div className="flex flex-col gap-6">
                      {/* Client Profile */}
                      {name && (
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1 font-semibold">
                            {t.booking.fullName}
                          </span>
                          <p className="font-display text-xl font-bold text-white tracking-wide">{name}</p>
                          {phone && <p className="text-xs font-sans text-white/60 font-mono mt-1">{phone}</p>}
                        </div>
                      )}

                      {/* Schedule Row */}
                      <div className="grid grid-cols-2 gap-6">
                        {date && (
                          <div>
                            <span className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1 font-semibold">
                              {t.booking.date}
                            </span>
                            <p className="font-sans text-base text-white font-semibold tracking-wide flex items-center gap-2">
                              <CalendarIcon className="w-4 h-4 text-gold-accent/70" />
                              {formatDisplayDate(date)}
                            </p>
                          </div>
                        )}
                        {time && (
                          <div>
                            <span className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1 font-semibold">
                              {t.booking.time}
                            </span>
                            <p className="font-sans text-base text-white font-semibold tracking-wide flex items-center gap-2">
                              <Clock className="w-4 h-4 text-gold-accent/70" />
                              {time}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Guests count */}
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1 font-semibold">
                          {t.booking.guests}
                        </span>
                        <p className="font-sans text-base text-white font-semibold flex items-center gap-2">
                          <Users className="w-4 h-4 text-gold-accent/70" />
                          {guests} {dir === 'rtl' ? 'أشخاص' : 'Guests'}
                        </p>
                      </div>

                      {/* Notes snippet */}
                      {notes && (
                        <div className="border-t border-dashed border-white/10 pt-4">
                          <span className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2 font-semibold">
                            {t.booking.notes}
                          </span>
                          <p className="font-sans text-sm italic text-white/60 line-clamp-3 bg-coal-light/30 p-3 rounded-lg leading-relaxed">
                            “{notes}”
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Footer estate details */}
                    <div className="mt-10 border-t border-white/10 pt-6">
                      <div className="flex items-start gap-3 text-white/50 text-xs font-sans">
                        <div className="w-2 h-2 rounded-full bg-green-500 mt-1" />
                        <div>
                          <p className="font-bold text-white/80 uppercase tracking-wider">{t.booking.branch}</p>
                          <p className="mt-0.5 font-light leading-relaxed">{t.booking.branchVal}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* FULL MODAL INTERFACE OVERLAYS */}
      
      {/* Processing Overlay */}
      <AnimatePresence>
        {isSubmitting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-soft-black/95 flex flex-col items-center justify-center backdrop-blur-sm"
          >
            <div className="flex flex-col items-center text-center max-w-md px-6">
              <Loader2 className="w-16 h-16 text-gold-accent animate-spin mb-6 stroke-[1.5]" />
              <motion.h3 
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="font-display text-xl md:text-2xl font-semibold tracking-wider text-white uppercase"
              >
                {t.booking.loadingText}
              </motion.h3>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Modal Overlay */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-soft-black/95 flex flex-col items-center justify-center p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="glass max-w-lg w-full rounded-2xl overflow-hidden relative shadow-2xl border border-gold-accent/30"
            >
              {/* Glowing Top Header Bar */}
              <div className="h-2 bg-gradient-to-r from-gold-accent via-gold-primary to-gold-accent" />
              
              <div className="p-8 md:p-10 text-center">
                
                {/* Big Check Circle Animation */}
                <div className="w-20 h-20 bg-gold-accent/10 border-2 border-gold-accent rounded-full flex items-center justify-center mx-auto mb-6 text-gold-accent relative">
                  <Check className="w-10 h-10 stroke-[3]" />
                  {/* Pulsing background */}
                  <div className="absolute inset-0 bg-gold-accent/20 rounded-full animate-ping opacity-50" />
                </div>

                <h3 className="font-display text-3xl font-bold text-white mb-3">
                  {t.booking.successTitle}
                </h3>
                <p className="font-sans text-white/60 text-base leading-relaxed mb-8">
                  {t.booking.successSubtitle}
                </p>

                {/* Details Summary Box */}
                <div className="bg-coal-dark/80 border border-white/10 rounded-xl p-6 text-left space-y-4 mb-8 relative overflow-hidden">
                  
                  {/* Top right gold tag */}
                  <div className="absolute -right-16 top-4 rotate-45 bg-gold-accent text-soft-black text-[9px] font-bold uppercase py-1.5 px-20 tracking-widest">
                    Confirmed
                  </div>

                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold mb-0.5">
                      {t.booking.resId}
                    </span>
                    <span className="font-sans font-bold text-gold-accent tracking-widest text-xl">
                      {resId}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold mb-0.5">
                        {t.booking.date}
                      </span>
                      <span className="font-sans font-semibold text-white tracking-wide text-sm">
                        {formatDisplayDate(date)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold mb-0.5">
                        {t.booking.time}
                      </span>
                      <span className="font-sans font-semibold text-white tracking-wide text-sm">
                        {time}
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-white/40 font-semibold mb-0.5">
                      {t.booking.branch}
                    </span>
                    <span className="font-sans font-medium text-white/80 text-xs">
                      {t.booking.branchVal}
                    </span>
                  </div>
                </div>

                {/* Close button */}
                <button
                  onClick={resetForm}
                  className="w-full bg-white text-soft-black font-extrabold uppercase tracking-widest py-4 rounded-lg text-sm hover:bg-gold-accent transition-all duration-300 shadow-xl"
                >
                  {t.booking.btnClose}
                </button>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
