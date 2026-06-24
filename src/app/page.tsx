'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import GoogleTrustBar from '@/components/GoogleTrustBar';
import Stats from '@/components/Stats';
import WhyChooseUs from '@/components/WhyChooseUs';
import MenuShowcase from '@/components/MenuShowcase';
import About from '@/components/About';
import InstagramFeed from '@/components/InstagramFeed';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import Contact from '@/components/Contact';
import FinalCTA from '@/components/FinalCTA';
import MobileActions from '@/components/MobileActions';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="bg-[#0a0908] min-h-screen text-[#faf6f0] selection:bg-[#c49a6c]/30 selection:text-[#faf6f0]">
      {/* Navigation Header */}
      <Header />

      {/* Main Content */}
      <main className="w-full flex flex-col">
        {/* Hero Section */}
        <Hero />

        {/* Google Trust Rating Bar */}
        <GoogleTrustBar />

        {/* Dynamic Counter & Business Stats */}
        <Stats />

        {/* Premium Dishes & Menu Showcase */}
        <MenuShowcase />

        {/* Why Choose Us Features */}
        <WhyChooseUs />

        {/* Storytelling & About Section */}
        <About />

        {/* Media Gallery with Lightbox */}
        <Gallery />

        {/* Customer Reviews & Google Testimonials */}
        <Reviews />

        {/* Instagram Social Grid */}
        <InstagramFeed />

        {/* Location & Map Section */}
        <Contact />

        {/* Final Call to Action */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating CTA & Mobile Shortcuts */}
      <MobileActions />
    </div>
  );
}
