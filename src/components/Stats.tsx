'use client';

import { motion } from 'framer-motion';
import { STATS_ITEMS } from '@/data/cafeData';
import { Award, Users, Star, Flame } from 'lucide-react';

const STAT_ICONS = [
  <Star key="rating" className="w-5 h-5" />,
  <Users key="followers" className="w-5 h-5" />,
  <Award key="reviews" className="w-5 h-5" />,
  <Flame key="hygiene" className="w-5 h-5" />,
];

export default function Stats() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 rounded-full bg-[#c49a6c]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {STATS_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-6 md:p-8 rounded-3xl text-center relative group overflow-hidden"
            >
              {/* Top hover border glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#c49a6c]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Centered Icon */}
              <div className="mx-auto w-12 h-12 rounded-2xl bg-[#c49a6c]/10 text-[#c49a6c] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                {STAT_ICONS[index]}
              </div>

              {/* Stat Value */}
              <h3 className="text-3xl md:text-4xl font-extrabold text-[#faf6f0] tracking-tight mt-2 group-hover:text-[#c49a6c] transition-colors duration-300">
                {item.value}
              </h3>

              {/* Stat Label */}
              <p className="text-sm font-bold text-[#faf6f0]/90 mt-1 uppercase tracking-wider">
                {item.label}
              </p>

              {/* Stat Description */}
              <p className="text-xs text-[#faf6f0]/50 mt-2 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
