'use client';

import { motion } from 'framer-motion';
import { countries } from '@/data/countries';
import Image from 'next/image';

export default function Countries() {
  const getFlagPath = (code: string) => `/country/${code}.png`;

  return (
    <section id="countries" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Participating Countries
          </h2>
          <p className="text-gray-400 text-lg">
            Teams competing in the FIFA World Cup 2026
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {countries.map((country, index) => (
            <motion.div
              key={country.code}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10 hover:border-green-500/50 transition-all cursor-pointer flex flex-col items-center"
            >
              <div className="relative w-20 h-20 mb-3">
                <Image
                  src={getFlagPath(country.code)}
                  alt={country.name}
                  fill
                  className="object-contain rounded"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/country/default.png';
                  }}
                />
              </div>
              <span className="text-sm font-medium text-center">{country.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}