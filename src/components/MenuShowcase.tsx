'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU_ITEMS } from '@/data/cafeData';
import { Star, ShoppingBag, Flame } from 'lucide-react';
import Image from 'next/image';

export default function MenuShowcase() {
  const [activeTab, setActiveTab] = useState<'all' | 'coffee' | 'food' | 'dessert'>('all');

  const filteredItems = activeTab === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-24 relative overflow-hidden bg-[#0d0c0b]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-[#c49a6c]/3 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-[400px] h-[400px] rounded-full bg-[#c49a6c]/3 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-widest font-extrabold text-[#c49a6c] bg-[#c49a6c]/10 px-4 py-1.5 rounded-full inline-flex items-center gap-1.5"
          >
            <Flame className="w-3.5 h-3.5 fill-[#c49a6c]" />
            Signature Specialties
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 text-[#faf6f0] tracking-tight text-glow"
          >
            Explore Our <span className="text-glow-gold">Craved Creations</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#faf6f0]/60 font-light mt-4 text-base sm:text-lg leading-relaxed"
          >
            Every item is prepared from scratch with top-tier hygiene practices and served fresh to guarantee an unforgettable taste.
          </motion.p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center flex-wrap gap-2 sm:gap-4 mb-12">
          {(['all', 'coffee', 'food', 'dessert'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold capitalize tracking-wide transition-all duration-300 cursor-pointer ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-[#c49a6c] to-[#b3885a] text-[#0a0908] shadow-[0_4px_15px_rgba(196,154,108,0.25)] scale-105'
                  : 'bg-[#161412] hover:bg-[#221e1b] text-[#faf6f0]/80 hover:text-[#faf6f0] border border-white/5'
              }`}
            >
              {tab === 'all' ? 'All Creations' : tab === 'coffee' ? 'Artisanal Coffee' : tab === 'food' ? 'Gourmet Eats' : 'Sweet Cravings'}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="glass-card rounded-3xl overflow-hidden flex flex-col group h-full"
              >
                {/* Image Showcase */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161412]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-w-7xl) 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0b] via-transparent to-transparent opacity-60" />
                  
                  {/* Tag badge */}
                  {item.tag && (
                    <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#c49a6c] text-[#0a0908] shadow-lg">
                      {item.tag}
                    </span>
                  )}

                  {/* Rating Badge */}
                  <span className="absolute bottom-4 right-4 flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-yellow-400 border border-white/5">
                    <Star className="w-3.5 h-3.5 fill-yellow-400" />
                    {item.rating}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow text-left">
                  <h3 className="text-lg font-bold text-[#faf6f0] group-hover:text-[#c49a6c] transition-colors duration-300">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#faf6f0]/50 font-light mt-2 line-clamp-3 leading-relaxed flex-grow">
                    {item.description}
                  </p>
                  
                  {/* Footer (Price & Order CTA) */}
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#c49a6c]/10">
                    <span className="text-xl font-black text-[#faf6f0]">
                      {item.price}
                    </span>
                    <button 
                      className="inline-flex items-center justify-center p-2.5 rounded-xl bg-[#c49a6c]/10 text-[#c49a6c] hover:bg-[#c49a6c] hover:text-[#0a0908] transition-all duration-300 border border-[#c49a6c]/10 group-hover:scale-105"
                      aria-label={`Order ${item.name}`}
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
