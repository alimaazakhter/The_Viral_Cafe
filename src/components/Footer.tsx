'use client';

import { Coffee, MapPin, Phone, Mail, Clock } from 'lucide-react';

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

const FacebookIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Footer() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-[#050403] border-t border-[#c49a6c]/10 text-left pt-16 pb-28 md:pb-16 relative overflow-hidden">
      {/* Background detail */}
      <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-[#c49a6c]/2 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: Brand details */}
          <div className="space-y-4">
            <a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="flex items-center gap-2 group">
              <div className="p-2 rounded-xl bg-gradient-to-br from-[#c49a6c] to-[#b3885a] text-[#0a0908] group-hover:scale-105 transition-transform duration-300">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-wider text-glow text-white">
                THE VIRAL<span className="text-[#c49a6c]"> CAFE</span>
              </span>
            </a>
            <p className="text-xs text-white/50 font-light leading-relaxed max-w-sm">
              Ahmedabad’s ultimate hotspot for coffee connoisseurs, gourmet burger lovers, and aesthetic seekers. Great food. Great moments. Crafted daily with love.
            </p>
            {/* Social handles */}
            <div className="flex gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 hover:bg-[#c49a6c]/10 hover:text-[#c49a6c] text-white/70 transition-colors border border-white/5"
                aria-label="Instagram Link"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 hover:bg-[#c49a6c]/10 hover:text-[#c49a6c] text-white/70 transition-colors border border-white/5"
                aria-label="Facebook Link"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5 pb-1 border-b border-[#c49a6c]/10 w-fit">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '#home' },
                { name: 'Menu', href: '#menu' },
                { name: 'About The Brand', href: '#about' },
                { name: 'Gallery Highlights', href: '#gallery' },
                { name: 'Customer Reviews', href: '#reviews' },
                { name: 'Contact & Map', href: '#contact' }
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="text-xs text-white/60 hover:text-[#c49a6c] transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Details */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5 pb-1 border-b border-[#c49a6c]/10 w-fit">
              Contact Us
            </h4>
            <div className="space-y-3 text-xs text-white/60">
              <div className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 text-[#c49a6c] shrink-0" />
                <p>
                  Safal Pegasus, Sindhu Bhavan Road, Bodakdev, Ahmedabad, Gujarat 380054
                </p>
              </div>
              <div className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-[#c49a6c]" />
                <p>+91 98765 43210</p>
              </div>
              <div className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-[#c49a6c]" />
                <p>hello@theviralcafe.com</p>
              </div>
            </div>
          </div>

          {/* Col 4: Opening Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5 pb-1 border-b border-[#c49a6c]/10 w-fit">
              Hours of Operation
            </h4>
            <div className="space-y-3 text-xs text-white/60">
              <div className="flex gap-3 items-start">
                <Clock className="w-4 h-4 text-[#c49a6c]" />
                <div>
                  <p className="font-bold text-white">Monday - Sunday</p>
                  <p className="mt-1 font-light">11:00 AM - 11:00 PM</p>
                  <p className="text-[10px] text-white/40 mt-0.5">Including Public Holidays</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} The Viral Cafe. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#c49a6c] transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-[#c49a6c] transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
