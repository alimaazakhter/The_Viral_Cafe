'use client';

import { motion } from 'framer-motion';
import { INSTAGRAM_POSTS } from '@/data/cafeData';
import { Heart, MessageCircle } from 'lucide-react';
import Image from 'next/image';

const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function InstagramFeed() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#0d0c0b]">
      {/* Glow backgrounds */}
      <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-[#c49a6c]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-widest font-extrabold text-[#c49a6c] bg-[#c49a6c]/10 px-4 py-1.5 rounded-full inline-flex items-center gap-1.5"
          >
            <InstagramIcon className="w-4 h-4" />
            Social Connection
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 text-[#faf6f0] tracking-tight text-glow"
          >
            Follow Us <span className="text-glow-gold">On Instagram</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#faf6f0]/60 font-light mt-4 text-base sm:text-lg leading-relaxed"
          >
            Join our 1,100+ community! Tag us in your stories and posts at <span className="font-semibold text-[#faf6f0]">@the_viralCafe</span> to get featured.
          </motion.p>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_POSTS.map((post, index) => (
            <motion.a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative aspect-square rounded-2xl overflow-hidden group border border-[#c49a6c]/10 bg-[#161412] shadow-lg"
            >
              {/* Post Image */}
              <Image
                src={post.src}
                alt={`Instagram Post ${post.id}`}
                fill
                sizes="(max-w-7xl) 16vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#0a0908]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                <InstagramIcon className="w-5 h-5 text-[#c49a6c] mb-2" />
                
                {/* Stats */}
                <div className="flex gap-4 text-xs font-semibold text-white mb-2">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-[#c49a6c] text-[#c49a6c]" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5 text-white" />
                    {post.comments}
                  </span>
                </div>

                {/* Caption Snippet */}
                <p className="text-[10px] text-white/70 line-clamp-2 leading-normal font-light">
                  {post.caption}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-transparent border border-[#c49a6c] hover:bg-[#c49a6c] hover:text-[#0a0908] text-[#c49a6c] font-bold text-sm transition-all duration-300 shadow-[0_4px_15px_rgba(196,154,108,0.1)] hover:shadow-[0_4px_20px_rgba(196,154,108,0.3)] hover:-translate-y-0.5"
          >
            <InstagramIcon className="w-4.5 h-4.5" />
            Follow @the_viralCafe
          </a>
        </motion.div>

      </div>
    </section>
  );
}
