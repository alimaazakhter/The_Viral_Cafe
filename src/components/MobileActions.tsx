'use client';

import { motion } from 'framer-motion';
import { Phone, Compass } from 'lucide-react';

export default function MobileActions() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/919876543210?text=Hi%20The%20Viral%20Cafe,%20I%20would%2520like%2520to%2520book%2520a%2520table%2520or%2520ask%2520about%2520the%2520menu!', '_blank');
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <motion.button
        onClick={handleWhatsAppClick}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-24 right-6 z-40 p-4 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-[0_10px_35px_rgba(37,211,102,0.4)] transition-colors duration-300 cursor-pointer group"
        aria-label="Contact us on WhatsApp"
      >
        {/* Glowing aura */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping group-hover:hidden" />
        
        {/* WhatsApp Icon SVG */}
        <svg
          className="w-6 h-6 fill-current relative z-10"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.004 2C6.51 2 2.014 6.5 2.014 12c0 2.16.7 4.21 2.02 5.87L2.9 22l4.3-1.13c1.57.86 3.32 1.31 5.12 1.31 5.49 0 9.99-4.5 9.99-10S17.5 2 12.004 2zm5.2 13c-.22.61-1.12 1.13-1.54 1.16-.4.03-.78.19-2.52-.49-2.22-.87-3.66-3.13-3.77-3.27-.11-.15-.88-1.17-.88-2.23 0-1.06.55-1.58.75-1.8.22-.22.42-.27.57-.27.15 0 .29.01.42.02.14.01.32.06.49.46.18.44.63 1.55.69 1.67.06.12.09.26.01.41-.08.15-.12.25-.25.39-.13.14-.27.32-.39.43-.14.13-.28.27-.12.55.16.28.73 1.2 1.56 1.95.83.75 1.54 1 1.8 1.11.26.11.41.09.57-.09.16-.18.7-1.13.88-.11.18.16.58.53 1.17 1.07.59.54.98.91 1.05 1.05.07.14.07.26-.14.41z" />
        </svg>
      </motion.button>

      {/* Suspended Mobile Floating Actions Pill (Mobile Only) */}
      <div className="fixed bottom-5 inset-x-4 z-40 md:hidden flex justify-center pointer-events-none">
        <div className="w-full max-w-sm rounded-full bg-[#0a0908]/85 backdrop-blur-xl border border-[#c49a6c]/25 p-2 flex gap-3 shadow-[0_15px_40px_rgba(0,0,0,0.85)] pointer-events-auto">
          
          {/* Quick Call */}
          <a
            href="tel:+919876543210"
            className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-[#161412] hover:bg-[#221e1b] border border-white/5 text-[#faf6f0] font-bold text-xs uppercase tracking-widest transition-colors duration-300"
          >
            <Phone className="w-4.5 h-4.5 text-[#c49a6c]" />
            Call Us
          </a>

          {/* Quick Directions */}
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-gradient-to-r from-[#c49a6c] to-[#b3885a] hover:from-[#b3885a] hover:to-[#a3794c] text-[#0a0908] font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_4px_15px_rgba(196,154,108,0.2)]"
          >
            <Compass className="w-4.5 h-4.5" />
            Directions
          </a>

        </div>
      </div>
    </>
  );
}
