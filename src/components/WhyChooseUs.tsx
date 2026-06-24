'use client';

import { motion } from 'framer-motion';
import { Leaf, Utensils, Sparkles, Sofa, Zap, Heart } from 'lucide-react';

const WHY_US_ITEMS = [
  {
    icon: <Leaf className="w-6 h-6" />,
    title: '100% Fresh Ingredients',
    desc: 'We source only premium, organic vegetables and high-quality milk daily. No artificial coloring or preservatives.'
  },
  {
    icon: <Utensils className="w-6 h-6" />,
    title: 'Artisanal Preparation',
    desc: 'Our chefs and trained baristas prepare every plate and cup with precision and care, ensuring consistent gourmet taste.'
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: 'Hygienic Kitchens',
    desc: 'We follow sanitization protocols that match international standards. Your health and safety are our highest priorities.'
  },
  {
    icon: <Sofa className="w-6 h-6" />,
    title: 'Cozy & Aesthetic Ambience',
    desc: 'With warm lighting, comfortable seating, and photo-ready corners, we offer the perfect spot for work and play.'
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Express & Friendly Service',
    desc: 'No long waiting times. Our digital order-to-table system and attentive staff ensure your food arrives hot and fresh.'
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: 'Ahmedabad’s Favorite Spot',
    desc: 'Loved by students, professionals, and families alike for our signature cold coffees, sizzling pastas, and loaded desserts.'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#0a0908]">
      {/* Background ambient light */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-[#c49a6c]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-widest font-extrabold text-[#c49a6c] bg-[#c49a6c]/10 px-4 py-1.5 rounded-full"
          >
            The Viral Experience
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 text-[#faf6f0] tracking-tight text-glow"
          >
            Why We Are <span className="text-glow-gold">The Talk of The Town</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#faf6f0]/60 font-light mt-4 text-base sm:text-lg leading-relaxed"
          >
            We blend high-quality culinary standards with a cozy atmosphere, giving you a cafe experience that is truly worth sharing.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {WHY_US_ITEMS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="glass-card p-8 rounded-3xl relative group overflow-hidden"
            >
              {/* Corner accent glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#c49a6c]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-2xl bg-[#c49a6c]/10 text-[#c49a6c] flex items-center justify-center mb-6 group-hover:bg-[#c49a6c] group-hover:text-[#0a0908] transition-all duration-300 group-hover:scale-105 shadow-inner">
                {item.icon}
              </div>

              {/* Card Title */}
              <h3 className="text-lg sm:text-xl font-bold text-[#faf6f0] group-hover:text-[#c49a6c] transition-colors duration-300">
                {item.title}
              </h3>

              {/* Card Description */}
              <p className="text-[#faf6f0]/60 font-light text-sm mt-3 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
