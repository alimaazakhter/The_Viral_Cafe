'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { REVIEWS } from '@/data/cafeData';
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote } from 'lucide-react';

export default function Reviews() {
  const [index, setIndex] = useState(0);

  const showNext = () => {
    setIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const showPrev = () => {
    setIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section id="reviews" className="py-24 relative overflow-hidden bg-[#0d0c0b]">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-[#c49a6c]/3 blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="mb-12">
          <span className="text-xs uppercase tracking-widest font-extrabold text-[#c49a6c] bg-[#c49a6c]/10 px-4 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 fill-[#c49a6c]" />
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 text-[#faf6f0] tracking-tight text-glow">
            What Our <span className="text-glow-gold">Guests Say</span>
          </h2>
          <div className="flex items-center justify-center gap-1.5 mt-3 text-sm text-[#faf6f0]/60">
            <span>Overall Google Rating:</span>
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400" />
              ))}
            </div>
            <span className="font-bold text-[#faf6f0]">4.7</span>
            <span>(37 Reviews)</span>
          </div>
        </div>

        {/* Testimonial Box */}
        <div className="relative min-h-[320px] md:min-h-[260px] flex items-center justify-center">
          
          {/* Quote Icon */}
          <div className="absolute top-0 left-4 md:left-12 text-[#c49a6c]/10 pointer-events-none">
            <Quote className="w-24 h-24 rotate-180" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="glass-card p-8 md:p-12 rounded-3xl relative z-10 w-full"
            >
              {/* Star Rating */}
              <div className="flex justify-center gap-1 text-yellow-400 mb-6">
                {[...Array(REVIEWS[index].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-base sm:text-lg md:text-xl text-[#faf6f0]/90 font-light italic leading-relaxed">
                "{REVIEWS[index].comment}"
              </p>

              {/* Author & Source */}
              <div className="mt-8">
                <h4 className="text-base font-extrabold text-[#faf6f0]">
                  {REVIEWS[index].name}
                </h4>
                <div className="flex items-center justify-center gap-2 text-xs text-[#faf6f0]/50 mt-1">
                  <span>{REVIEWS[index].date}</span>
                  <span>•</span>
                  <span className="text-[#c49a6c] font-semibold">Verified {REVIEWS[index].source} Review</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center gap-6 mt-8">
          <button
            onClick={showPrev}
            className="p-3.5 rounded-full bg-[#161412] hover:bg-[#c49a6c]/10 hover:text-[#c49a6c] text-[#faf6f0]/80 transition-all duration-300 border border-white/5 cursor-pointer hover:scale-105"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          {/* Indicators */}
          <div className="flex gap-1.5">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === i ? 'w-6 bg-[#c49a6c]' : 'w-1.5 bg-[#faf6f0]/20'
                }`}
                aria-label={`Go to review ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={showNext}
            className="p-3.5 rounded-full bg-[#161412] hover:bg-[#c49a6c]/10 hover:text-[#c49a6c] text-[#faf6f0]/80 transition-all duration-300 border border-white/5 cursor-pointer hover:scale-105"
            aria-label="Next review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
