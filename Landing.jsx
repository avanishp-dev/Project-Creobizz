import React from 'react';
import Navbar from './navbar';
import Hero from './Hero';
import ContentGrid from './ContentGrid';
import Marquee from './MArquee';
import SplitBoards from './splitboard';
import HowItWorks from './Howitworks';
import Testimonials from './Testimonials';
import Pricing from './Pricing';
import Faq from './faq';
import Footer from './Footer';
import { Toaster } from './components/ui/toaster';

export default function Landing() {
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <ContentGrid />
      <Marquee />
      <SplitBoards />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <Faq />
      <Footer />
      <Toaster />
    </div>
  );
}
