'use client';

import { useState } from 'react';
import Hero from '@/components/Hero';
import WorldCupInfo from '@/components/WorldCupInfo';
import MatchSchedule from '@/components/MatchSchedule';
import Packages from '@/components/Packages';
import Countries from '@/components/Countries';
import ContactForm from '@/components/ContactForm';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Home() {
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