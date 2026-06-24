'use client';

import { motion } from 'framer-motion';
import { Coffee, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#0a0908]">
      {/* Ambient gradient */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 rounded-full bg-[#c49a6c]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Grid: Elegant Image Frame Collage */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative w-full aspect-[4/5] max-w-[420px] mx-auto">
              
              {/* Back Image (Cafe Atmosphere) */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="absolute top-0 left-0 w-[85%] aspect-[4/5] rounded-3xl overflow-hidden border border-[#c49a6c]/10 shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
              >
                <Image
                  src="/images/unnamed (3).webp"
                  alt="The Viral Cafe Ambience"
                  fill
                  className="object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                />
              </motion.div>

              {/* Front Image (Cozy Corner) */}
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute bottom-0 right-0 w-[65%] aspect-[4/5] rounded-3xl overflow-hidden border border-[#c49a6c]/30 shadow-[0_25px_50px_rgba(0,0,0,0.8)] z-10"
              >
                <Image
                  src="/images/unnamed (1).webp"
                  alt="The Viral Cafe Cozy Seating"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>

              {/* Gold Floating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute top-1/2 right-[20%] -translate-y-1/2 translate-x-12 z-20 bg-gradient-to-br from-[#c49a6c] to-[#b3885a] p-5 rounded-2xl shadow-xl text-[#0a0908] flex flex-col items-center justify-center border border-[#faf6f0]/10 scale-95 md:scale-100"
              >
                <Sparkles className="w-6 h-6 animate-pulse mb-1" />
                <span className="text-xl font-black">4.7 ★</span>
                <span className="text-[9px] font-bold uppercase tracking-wider text-center mt-0.5">Top-Rated Spot</span>
              </motion.div>
            </div>
          </div>

          {/* Right Grid: About Details */}
          <div className="lg:col-span-7 space-y-6 text-left order-1 lg:order-2">
            
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs uppercase tracking-widest font-extrabold text-[#c49a6c] bg-[#c49a6c]/10 px-4 py-1.5 rounded-full inline-block"
            >
              Our Story
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-black text-[#faf6f0] tracking-tight leading-tight text-glow"
            >
              Crafting Memories, <br />
              <span className="text-glow-gold">One Dish At A Time</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-4 text-base text-[#faf6f0]/70 font-light leading-relaxed"
            >
              <p>
                Born in Ahmedabad, Gujarat, <strong>The Viral Cafe</strong> started with a simple vision: to create a cozy, premium space where neighbors can gather over exceptional coffee and mouth-watering meals.
              </p>
              <p>
                We believe that a cafe is more than just a menu; it is a community hub. That is why we have designed every corner of our outlet to feel warm, welcoming, and photogenic, making it the perfect setting for study sessions, remote work, or family get-togethers.
              </p>
            </motion.div>

            {/* Core Values Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-3"
              >
                <div className="p-2 rounded-xl bg-[#c49a6c]/10 text-[#c49a6c] mt-0.5">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#faf6f0] text-sm">Artisanal Coffee</h4>
                  <p className="text-xs text-[#faf6f0]/50 mt-0.5">Expertly sourced and roasted Arabica blends.</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-3"
              >
                <div className="p-2 rounded-xl bg-[#c49a6c]/10 text-[#c49a6c] mt-0.5">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#faf6f0] text-sm">Warm Hospitality</h4>
                  <p className="text-xs text-[#faf6f0]/50 mt-0.5">Welcoming team committed to your comfort.</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex items-start gap-3"
              >
                <div className="p-2 rounded-xl bg-[#c49a6c]/10 text-[#c49a6c] mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#faf6f0] text-sm">Hygienic standard</h4>
                  <p className="text-xs text-[#faf6f0]/50 mt-0.5">Freshly prepared, zero compromised quality.</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex items-start gap-3"
              >
                <div className="p-2 rounded-xl bg-[#c49a6c]/10 text-[#c49a6c] mt-0.5">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#faf6f0] text-sm">Aesthetic Spaces</h4>
                  <p className="text-xs text-[#faf6f0]/50 mt-0.5">Instagram-ready seating and ambient layouts.</p>
                </div>
              </motion.div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
