'use client';

import { useState, useEffect } from 'react';
import Hero from '@/components/Hero';
import WorldCupInfo from '@/components/WorldCupInfo';
import MatchSchedule from '@/components/MatchSchedule';
import Packages from '@/components/Packages';
import Countries from '@/components/Countries';
import ContactForm from '@/components/ContactForm';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { trackVisitor } from '@/lib/orders';

export default function Home() {
  useEffect(() => {
    // Track visitor on page load
    trackVisitor().catch(console.error);
    
    // Update visitor activity every 5 minutes while on page
    const activityInterval = setInterval(() => {
      trackVisitor().catch(console.error);
    }, 5 * 60 * 1000); // 5 minutes

    return () => clearInterval(activityInterval);
  }, []);

  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <WorldCupInfo />
      <MatchSchedule />
      <Packages />
      <Countries />
      <ContactForm />
      <Footer />
    </main>
  );
}