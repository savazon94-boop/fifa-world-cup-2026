'use client';

import { motion } from 'framer-motion';
import { Ticket, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black/50 border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Ticket className="w-6 h-6 text-green-400" />
              <span className="text-xl font-bold">FIFA World Cup 2026</span>
            </div>
            <p className="text-gray-400 text-sm">
              Your official source for World Cup tickets and travel packages.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#matches" className="hover:text-green-400 transition-colors">Matches</a></li>
              <li><a href="#packages" className="hover:text-green-400 transition-colors">Packages</a></li>
              <li><a href="#countries" className="hover:text-green-400 transition-colors">Countries</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>support@fifawc2026.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+1 (416) 782-9354</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Tournament Info</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>June 11 - July 19, 2026</li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>16 Cities, 3 Countries</span>
              </li>
              <li>104 Matches</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2026 FIFA World Cup 2026 Ticket Sales. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}