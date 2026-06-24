'use client';

import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Mail, Compass, ExternalLink } from 'lucide-react';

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

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#0a0908]">
      {/* Background decoration */}
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-[#c49a6c]/3 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-[#c49a6c] bg-[#c49a6c]/10 px-4 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#c49a6c]" />
            Find Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 text-[#faf6f0] tracking-tight text-glow">
            Visit Our <span className="text-glow-gold">Aesthetic Cafe</span>
          </h2>
          <p className="text-[#faf6f0]/60 font-light mt-4 text-base sm:text-lg leading-relaxed">
            Drop by for freshly brewed coffee, tasty foods, and comfortable seatings. Located in Ahmedabad's finest dining neighborhood.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Grid: Contact Information Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Info Cards Container */}
            <div className="space-y-6">
              
              {/* Address card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card p-6 rounded-3xl flex gap-4 text-left"
              >
                <div className="p-3 rounded-2xl bg-[#c49a6c]/10 text-[#c49a6c] h-fit">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-[#faf6f0]/60 uppercase tracking-wider">Our Address</h4>
                  <p className="text-base font-bold text-[#faf6f0] mt-2">
                    Shop No. 5, ground Floor, Safal Pegasus, <br />
                    Sindhu Bhavan Road, Bodakdev, <br />
                    Ahmedabad, Gujarat 380054
                  </p>
                </div>
              </motion.div>

              {/* Hours card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass-card p-6 rounded-3xl flex gap-4 text-left"
              >
                <div className="p-3 rounded-2xl bg-[#c49a6c]/10 text-[#c49a6c] h-fit">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-[#faf6f0]/60 uppercase tracking-wider">Opening Hours</h4>
                  <p className="text-base font-bold text-[#faf6f0] mt-2">
                    Monday - Sunday: <br />
                    11:00 AM - 11:00 PM
                  </p>
                  <p className="text-xs text-emerald-400 font-semibold mt-1 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Open Now
                  </p>
                </div>
              </motion.div>

              {/* Phone / Social card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="glass-card p-6 rounded-3xl flex gap-4 text-left"
              >
                <div className="p-3 rounded-2xl bg-[#c49a6c]/10 text-[#c49a6c] h-fit">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-[#faf6f0]/60 uppercase tracking-wider">Get In Touch</h4>
                  <p className="text-base font-bold text-[#faf6f0] mt-2">
                    +91 98765 43210
                  </p>
                  <p className="text-sm text-[#faf6f0]/70 font-light mt-1">
                    hello@theviralcafe.com
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Quick Instagram Link Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass-card p-6 rounded-3xl bg-gradient-to-br from-[#161412] to-[#0a0908] border-[#c49a6c]/20 flex items-center justify-between"
            >
              <div className="flex items-center gap-3 text-left">
                <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-600 to-yellow-500 text-white shadow-lg">
                  <InstagramIcon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Daily Specials Feed</h4>
                  <p className="text-xs text-white/50">Follow stories & secret discounts</p>
                </div>
              </div>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#c49a6c] hover:text-white transition-colors duration-300"
              >
                Follow
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>

          </div>

          {/* Right Grid: Google Maps Integration */}
          <div className="lg:col-span-7 h-full min-h-[350px] lg:min-h-[auto]">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full h-full rounded-3xl overflow-hidden border border-[#c49a6c]/15 shadow-2xl relative bg-[#161412] group min-h-[350px] lg:min-h-[450px]"
            >
              <iframe
                title="Google Maps Location for The Viral Cafe"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.697920704443!2d72.50642597592398!3d23.034866416209214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84b5b2a09c21%3A0xa193910c2c317!2sSindhu%20Bhavan%20Marg%2C%20Bodakdev%2C%20Ahmedabad%2C%20Gujarat%20380054!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full border-0 filter invert-[90%] hue-rotate-[180deg] contrast-[105%] opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              
              {/* Floating Directions Button */}
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-6 right-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#c49a6c] to-[#b3885a] hover:from-[#b3885a] hover:to-[#a3794c] text-[#0a0908] font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] cursor-pointer"
              >
                Get Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
