import React from 'react';
import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { StatsBar } from '@/components/sections/StatsBar';
import { WhyDifferent } from '@/components/sections/WhyDifferent';
import { Features } from '@/components/sections/Features';
import { InteractiveDemo } from '@/components/sections/InteractiveDemo';
import { AppScreenshots } from '@/components/sections/AppScreenshots';
import { FAQ } from '@/components/sections/FAQ';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/sections/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <WhyDifferent />
        <Features />
        <InteractiveDemo />
        <AppScreenshots />
        <FAQ />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

