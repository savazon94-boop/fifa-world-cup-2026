'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { packages, Package } from '@/data/packages';
import { Hotel, Plane, Ticket, Sparkles } from 'lucide-react';
import PaymentForm from './PaymentForm';
import { matches } from '@/data/matches';

export default function Packages() {
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [showPayment, setShowPayment] = useState(false);

  const getPackageMatch = (packageItem: Package) => {
    return matches.find(m => packageItem.matchIds.includes(m.id));
  };

  const handleBuyPackage = (pkg: Package) => {
    setSelectedPackage(pkg);
    setShowPayment(true);
  };

  return (
    <section id="packages" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Travel Packages
          </h2>
          <p className="text-gray-400 text-lg">
            Complete packages including match tickets, hotel accommodations, and flights
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => {
            const match = getPackageMatch(pkg);
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-green-500/50 transition-all"
              >
                <div className="h-48 bg-gradient-to-r from-green-600 to-blue-600 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/30"></div>
                  <div className="absolute top-4 right-4 bg-yellow-500 px-3 py-1 rounded-full text-black text-sm font-bold">
                    Save ${pkg.savings}
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-2xl font-bold mb-1">{pkg.name}</h3>
                    <p className="text-sm text-gray-200">{pkg.description}</p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <Ticket className="w-5 h-5 text-green-400" />
                      <div>
                        <div className="font-semibold">Match Ticket</div>
                        <div className="text-sm text-gray-400">
                          {match?.stage} • {match?.venue}
                        </div>
                        <div className="text-green-400 font-semibold">${pkg.ticketPrice}</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Hotel className="w-5 h-5 text-blue-400" />
                      <div>
                        <div className="font-semibold">{pkg.hotel.name}</div>
                        <div className="text-sm text-gray-400">
                          {'⭐'.repeat(pkg.hotel.stars)} • {pkg.hotel.nights} nights
                        </div>
                        <div className="text-blue-400 font-semibold">
                          ${pkg.hotel.pricePerNight}/night
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Plane className="w-5 h-5 text-purple-400" />
                      <div>
                        <div className="font-semibold">Flight</div>
                        <div className="text-sm text-gray-400">
                          {pkg.flight.from} → {pkg.flight.to}
                        </div>
                        <div className="text-purple-400 font-semibold">${pkg.flight.price}</div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-semibold">Total Price</span>
                      <div>
                        <span className="text-3xl font-bold text-green-400">${pkg.totalPrice}</span>
                        <div className="text-sm text-gray-400 text-right">
                          Save ${pkg.savings}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleBuyPackage(pkg)}
                      className="w-full bg-gradient-to-r from-green-500 to-blue-500 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                    >
                      Book Package
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {showPayment && selectedPackage && getPackageMatch(selectedPackage) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-gray-900 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Purchase Package: {selectedPackage.name}</h3>
              <button
                onClick={() => setShowPayment(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
              <PaymentForm 
                match={getPackageMatch(selectedPackage)!} 
                packagePrice={selectedPackage.totalPrice}
                packageData={selectedPackage}
                onClose={() => setShowPayment(false)} 
              />
          </div>
        </div>
      )}
    </section>
  );
}