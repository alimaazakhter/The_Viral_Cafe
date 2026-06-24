'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Compass, Phone } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#0d0c0b]">
      {/* Background Image with warm overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15 filter scale-105"
          style={{ backgroundImage: "url('/images/unnamed (3).webp')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0c0b] via-[#0d0c0b]/80 to-[#0a0908]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass p-10 md:p-16 rounded-3xl border border-[#c49a6c]/20 shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative overflow-hidden"
        >
          {/* Decorative ambient light */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#c49a6c]/10 blur-[120px] pointer-events-none" />

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Ready to Experience <br />
            <span className="text-glow-gold">The Viral Cafe?</span>
          </h2>
          
          <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto mt-6 font-light leading-relaxed">
            Step in today for the finest specialty coffee, scrumptious culinary eats, and cozy local cafe vibes in Ahmedabad. We can't wait to serve you!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#c49a6c] to-[#b3885a] hover:from-[#b3885a] hover:to-[#a3794c] text-[#0a0908] font-bold text-sm sm:text-base transition-all duration-300 shadow-[0_4px_25px_rgba(196,154,108,0.3)] hover:shadow-[0_4px_30px_rgba(196,154,108,0.5)] hover:-translate-y-0.5 cursor-pointer"
            >
              Get Directions
              <Compass className="w-5 h-5" />
            </a>
            
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-transparent hover:bg-white/5 border border-white/20 hover:border-[#c49a6c]/50 text-white font-semibold text-sm sm:text-base transition-all duration-300 backdrop-blur-sm hover:-translate-y-0.5 cursor-pointer"
            >
              Contact Us
              <Phone className="w-4.5 h-4.5" />
            </a>
          </div>

          {/* Small social tagline */}
          <p className="text-xs text-white/40 mt-8 font-light">
            Loved by 1100+ Instagram followers • Google Rating 4.7 ★
          </p>
        </motion.div>
      </div>
    </section>
  );
}
