'use client';

import { motion } from 'framer-motion';
import { Star, ShieldCheck, MapPin, ArrowUpRight } from 'lucide-react';

export default function GoogleTrustBar() {
  return (
    <div className="relative z-20 -mt-8 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto rounded-3xl glass shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-[#c49a6c]/20 p-6 md:p-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center divide-y md:divide-y-0 md:divide-x divide-[#c49a6c]/10">
          
          {/* Rating */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left pb-4 md:pb-0 md:pr-6">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#c49a6c]">Verified Rating</span>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-3xl font-extrabold text-[#faf6f0]">4.7</span>
              <div className="flex flex-col">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4.5 h-4.5 ${
                        i < 4
                          ? 'fill-[#d4af37] text-[#d4af37]'
                          : 'fill-[#d4af37]/30 text-[#d4af37]/30'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-[#faf6f0]/60 mt-0.5">37 Verified Reviews</span>
              </div>
            </div>
          </div>

          {/* Location Badge */}
          <div className="flex items-center gap-4 justify-center md:justify-start py-4 md:py-0 md:px-8">
            <div className="p-3 rounded-full bg-[#c49a6c]/10 text-[#c49a6c]">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="text-left">
              <span className="text-[11px] uppercase tracking-wider font-semibold text-[#c49a6c]">Find Us At</span>
              <h4 className="text-sm font-bold text-[#faf6f0] mt-0.5">Ahmedabad, Gujarat</h4>
              <p className="text-xs text-[#faf6f0]/50">Prime outlet with comfortable dine-in</p>
            </div>
          </div>

          {/* Trust Check */}
          <div className="flex items-center justify-between pt-4 md:pt-0 md:pl-8">
            <div className="flex items-center gap-3 text-left">
              <div className="p-3 rounded-full bg-emerald-500/10 text-emerald-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#faf6f0]">100% Google Local Trust</h4>
                <p className="text-xs text-[#faf6f0]/50">Top-rated dining destination</p>
              </div>
            </div>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex p-2.5 rounded-full bg-[#faf6f0]/5 hover:bg-[#c49a6c]/10 hover:text-[#c49a6c] text-[#faf6f0]/70 transition-all duration-300 border border-white/5 hover:border-[#c49a6c]/30 group"
            >
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
