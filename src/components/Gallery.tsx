'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CAFE_IMAGES, CafeImage } from '@/data/cafeData';
import { Maximize2, X, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export default function Gallery() {
  const [filter, setFilter] = useState<'all' | 'food' | 'coffee' | 'ambience'>('all');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const filteredImages = filter === 'all'
    ? CAFE_IMAGES
    : CAFE_IMAGES.filter((img) => img.category === filter);

  const openLightbox = (imageSrc: string) => {
    const originalIndex = CAFE_IMAGES.findIndex((img) => img.src === imageSrc);
    if (originalIndex !== -1) {
      setSelectedImageIndex(originalIndex);
    }
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % CAFE_IMAGES.length);
    }
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + CAFE_IMAGES.length) % CAFE_IMAGES.length);
    }
  };

  return (
    <section id="gallery" className="py-24 relative overflow-hidden bg-[#0a0908]">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-[#c49a6c]/3 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-widest font-extrabold text-[#c49a6c] bg-[#c49a6c]/10 px-4 py-1.5 rounded-full inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 fill-[#c49a6c]" />
            Visual Tour
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 text-[#faf6f0] tracking-tight text-glow"
          >
            A Glimpse of <span className="text-glow-gold">The Viral Experience</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#faf6f0]/60 font-light mt-4 text-base sm:text-lg leading-relaxed"
          >
            Explore our aesthetic interiors, cozy sitting areas, gourmet food plating, and signature coffee drinks.
          </motion.p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center flex-wrap gap-2 sm:gap-4 mb-12">
          {(['all', 'coffee', 'food', 'ambience'] as const).map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full text-xs font-semibold capitalize tracking-wide transition-all duration-300 cursor-pointer ${
                filter === category
                  ? 'bg-gradient-to-r from-[#c49a6c] to-[#b3885a] text-[#0a0908] shadow-[0_4px_15px_rgba(196,154,108,0.2)]'
                  : 'bg-[#161412] hover:bg-[#221e1b] text-[#faf6f0]/70 hover:text-[#faf6f0]'
              }`}
            >
              {category === 'all' ? 'Show All' : category === 'coffee' ? 'Barista Coffee' : category === 'food' ? 'Food Specialties' : 'Ambience & Vibes'}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={img.id}
                onClick={() => openLightbox(img.src)}
                className="relative aspect-[3/4] rounded-3xl overflow-hidden group cursor-pointer border border-[#c49a6c]/10 bg-[#161412] shadow-lg"
              >
                {/* Image */}
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-w-7xl) 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Dark Hover Overlay */}
                <div className="absolute inset-0 bg-[#0a0908]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-between p-6 text-left">
                  
                  {/* Top: Category Tag */}
                  <span className="self-end text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#c49a6c]/20 text-[#c49a6c] border border-[#c49a6c]/25">
                    {img.category}
                  </span>

                  {/* Center: Maximize Icon */}
                  <div className="p-3 rounded-full bg-[#c49a6c] text-[#0a0908] scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
                    <Maximize2 className="w-5 h-5" />
                  </div>

                  {/* Bottom: Text Info */}
                  <div className="w-full">
                    <h3 className="text-white font-bold text-base leading-tight mt-1">
                      {img.title}
                    </h3>
                    <p className="text-[10px] text-white/50 uppercase tracking-widest font-semibold mt-1">
                      Click to expand
                    </p>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImageIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-50 bg-[#0a0908]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 md:top-8 md:right-8 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300 border border-white/5 cursor-pointer z-50"
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation Left */}
              <button
                onClick={showPrev}
                className="absolute left-4 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300 border border-white/5 cursor-pointer z-50"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Main Expanded Image Container */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full aspect-[4/5] md:aspect-[16/10] rounded-3xl overflow-hidden border border-[#c49a6c]/20 shadow-[0_30px_70px_rgba(0,0,0,0.9)] bg-[#161412]"
              >
                <Image
                  src={CAFE_IMAGES[selectedImageIndex].src}
                  alt={CAFE_IMAGES[selectedImageIndex].alt}
                  fill
                  className="object-contain"
                />

                {/* Caption Bar */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 text-left">
                  <span className="text-[10px] text-[#c49a6c] font-bold uppercase tracking-wider">
                    {CAFE_IMAGES[selectedImageIndex].category}
                  </span>
                  <h3 className="text-white font-extrabold text-xl mt-1 leading-tight">
                    {CAFE_IMAGES[selectedImageIndex].title}
                  </h3>
                  <p className="text-sm text-white/60 font-light mt-1 max-w-xl">
                    {CAFE_IMAGES[selectedImageIndex].alt}
                  </p>
                </div>
              </motion.div>

              {/* Navigation Right */}
              <button
                onClick={showNext}
                className="absolute right-4 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300 border border-white/5 cursor-pointer z-50"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
