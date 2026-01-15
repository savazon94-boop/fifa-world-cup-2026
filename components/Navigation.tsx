'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Ticket } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Ticket className="w-8 h-8 text-green-400" />
            <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              FIFA World Cup 2026
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#matches" className="hover:text-green-400 transition-colors">
              Matches
            </a>
            <a href="#packages" className="hover:text-green-400 transition-colors">
              Packages
            </a>
            <a href="#countries" className="hover:text-green-400 transition-colors">
              Countries
            </a>
            <a
              href="#tickets"
              className="bg-gradient-to-r from-green-500 to-blue-500 px-6 py-2 rounded-full hover:shadow-lg transition-all"
            >
              Buy Tickets
            </a>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-black/95 backdrop-blur-md"
        >
          <div className="px-4 py-4 space-y-4">
            <a href="#matches" className="block hover:text-green-400 transition-colors">
              Matches
            </a>
            <a href="#packages" className="block hover:text-green-400 transition-colors">
              Packages
            </a>
            <a href="#countries" className="block hover:text-green-400 transition-colors">
              Countries
            </a>
            <a
              href="#tickets"
              className="block bg-gradient-to-r from-green-500 to-blue-500 px-6 py-2 rounded-full text-center"
            >
              Buy Tickets
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}