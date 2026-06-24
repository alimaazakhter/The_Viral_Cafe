'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, Clock, Heart } from 'lucide-react';

const HERO_SLIDES = [
  {
    image: '/images/unnamed (3).webp',
    tagline: 'Ahmedabad’s Premium Hangout',
    title: 'Where Every Cup Tells a Story',
    desc: 'Indulge in artisanal coffees, gourmet burgers, and delectable waffles crafted with passion. Step into a space designed for conversations, comfort, and memories.',
    cardImage: '/images/unnamed (1).webp',
    cardLabel: 'Cozy Ambience',
    cardTitle: 'Cozy Seating Area'
  },
  {
    image: '/images/unnamed (5).webp',
    tagline: 'Gourmet Culinary Art',
    title: 'Flavors That Keep You Coming Back',
    desc: 'From our kitchen to your table, experience fresh ingredients, hygienic preparation, and signature dishes that redefine local cafe dining.',
    cardImage: '/images/unnamed (5).webp',
    cardLabel: 'Chef Specialty',
    cardTitle: 'The Ultimate Crispy Burger'
  },
  {
    image: '/images/unnamed (2).webp',
    tagline: 'Specialty Crafted Coffee',
    title: 'Brewed to Absolute Perfection',
    desc: 'Sourced from the finest coffee estates and brewed by expert baristas. Try our signature cold brews, classic lattes, and specialty iced coffees.',
    cardImage: '/images/unnamed (2).webp',
    cardLabel: 'Barista Craft',
    cardTitle: 'Iced Caramel Macchiato'
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen lg:min-h-[95vh] flex items-center justify-center overflow-hidden pt-24 pb-12 md:py-20 bg-[#0a0908]">
      {/* Background Image Slideshow with Ken Burns Effect */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.5, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${HERO_SLIDES[currentSlide].image}')` }}
          />
        </AnimatePresence>
        
        {/* Dynamic Mobile-optimized overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0908]/70 via-[#0a0908]/50 to-[#0a0908] lg:bg-gradient-to-r lg:from-[#0a0908]/90 lg:via-[#0a0908]/80 lg:to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c49a6c]/10 border border-[#c49a6c]/25 text-[#c49a6c] text-[10px] sm:text-xs font-semibold uppercase tracking-wider shadow-inner"
            >
              <Heart className="w-3.5 h-3.5 fill-[#c49a6c]" />
              {HERO_SLIDES[currentSlide].tagline}
            </motion.div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-glow">
              <span className="block text-glow-gold bg-gradient-to-r from-[#faf6f0] via-[#ebdccb] to-[#c49a6c] bg-clip-text text-transparent">
                {HERO_SLIDES[currentSlide].title.split(' ').slice(0, -2).join(' ')}
              </span>
              <span className="block text-[#faf6f0] mt-1">
                {HERO_SLIDES[currentSlide].title.split(' ').slice(-2).join(' ')}
              </span>
            </h1>

            {/* Description */}
            <motion.p
              key={`desc-${currentSlide}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-sm sm:text-lg text-[#faf6f0]/75 max-w-2xl font-light leading-relaxed"
            >
              {HERO_SLIDES[currentSlide].desc}
            </motion.p>

            {/* Mobile Featured Dish Showcase Card (Visible only on mobile/tablet) */}
            <motion.div
              key={`mobile-card-${currentSlide}`}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="block lg:hidden w-full aspect-[16/10] rounded-3xl overflow-hidden relative border border-[#c49a6c]/25 shadow-[0_20px_45px_rgba(0,0,0,0.6)] bg-[#161412] mt-4"
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('${HERO_SLIDES[currentSlide].cardImage}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent flex items-end p-5 text-left">
                <div>
                  <span className="text-[9px] text-[#c49a6c] font-black uppercase tracking-widest bg-[#c49a6c]/15 px-2.5 py-1 rounded-full border border-[#c49a6c]/25">
                    {HERO_SLIDES[currentSlide].cardLabel}
                  </span>
                  <h3 className="text-white font-extrabold text-lg sm:text-xl mt-2 tracking-tight">
                    {HERO_SLIDES[currentSlide].cardTitle}
                  </h3>
                </div>
              </div>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#faf6f0]/60 pt-2"
            >
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
                <span className="font-semibold text-[#faf6f0]">4.7 rating</span> (37+ Google reviews)
              </div>
              <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-[#c49a6c]/50" />
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#c49a6c]" />
                Open Daily: <span className="font-semibold text-[#faf6f0]">11:00 AM - 11:00 PM</span>
              </div>
            </motion.div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 pt-4 w-full sm:w-auto"
            >
              <button
                onClick={() => scrollToSection('#menu')}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#c49a6c] to-[#b3885a] hover:from-[#b3885a] hover:to-[#a3794c] text-[#0a0908] font-bold text-sm sm:text-base transition-all duration-300 shadow-[0_4px_25px_rgba(196,154,108,0.3)] hover:shadow-[0_4px_30px_rgba(196,154,108,0.5)] hover:-translate-y-0.5 cursor-pointer w-full sm:w-auto"
              >
                Explore Menu
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollToSection('#contact')}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-transparent hover:bg-white/5 border border-[#faf6f0]/20 hover:border-[#c49a6c]/50 text-[#faf6f0] font-semibold text-sm sm:text-base transition-all duration-300 backdrop-blur-sm hover:-translate-y-0.5 cursor-pointer w-full sm:w-auto"
              >
                Visit Cafe
              </button>
            </motion.div>
          </div>

          {/* Hero Content Right: Floating Interactive Showcase (Visible on desktop) */}
          <div className="lg:col-span-5 hidden lg:block relative h-[450px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              {/* Foreground Image Frame 1 */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute top-4 left-6 w-[280px] h-[340px] rounded-3xl overflow-hidden border border-[#c49a6c]/20 shadow-[0_20px_50px_rgba(0,0,0,0.7)] group"
              >
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('/images/unnamed (1).webp')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                  <div>
                    <span className="text-[10px] text-[#c49a6c] font-bold uppercase tracking-wider">Aesthetic Seating</span>
                    <h3 className="text-white font-bold text-lg mt-0.5">Cozy & Chill Vibes</h3>
                  </div>
                </div>
              </motion.div>

              {/* Foreground Image Frame 2 */}
              <motion.div
                animate={{
                  y: [0, 10, 0],
                }}
                transition={{
                  duration: 6,
                  delay: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute bottom-4 right-6 w-[220px] h-[280px] rounded-3xl overflow-hidden border border-[#c49a6c]/20 shadow-[0_20px_50px_rgba(0,0,0,0.7)] group z-20"
              >
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('/images/unnamed (11).webp')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-5">
                  <div>
                    <span className="text-[10px] text-[#c49a6c] font-bold uppercase tracking-wider">Premium Waffles</span>
                    <h3 className="text-white font-bold text-base mt-0.5">Indulgent Desserts</h3>
                  </div>
                </div>
              </motion.div>

              {/* Small decorative badges */}
              <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-4 bg-gradient-to-br from-[#c49a6c] to-[#b3885a] p-4 rounded-2xl shadow-lg border border-[#faf6f0]/10 flex flex-col items-center justify-center text-[#0a0908] z-30 scale-90">
                <span className="text-2xl font-black">4.7</span>
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-95">Google Star</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
