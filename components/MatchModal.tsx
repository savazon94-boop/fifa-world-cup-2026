'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, MapPin, DollarSign } from 'lucide-react';
import { Match } from '@/data/matches';
import { format } from 'date-fns';
import PaymentForm from './PaymentForm';

interface MatchModalProps {
  match: Match;
  onClose: () => void;
}

export default function MatchModal({ match, onClose }: MatchModalProps) {
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-gray-900 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>

          <div className="mb-6">
            <h3 className="text-2xl font-bold mb-2">{match.stage}</h3>
            <div className="flex items-center space-x-4 text-gray-400 mb-4">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{format(new Date(match.date), 'EEEE, MMMM d, yyyy')} at {match.time}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <MapPin className="w-4 h-4" />
              <span>{match.venue}, {match.city}, {match.country}</span>
            </div>
          </div>

          <div className="mb-6 p-4 bg-white/5 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-lg font-semibold">{match.team1} vs {match.team2}</span>
            </div>
            <div className="flex items-center space-x-2 text-green-400">
              <DollarSign className="w-4 h-4" />
              <span className="text-xl font-bold">${match.price}</span>
            </div>
          </div>

          <PaymentForm match={match} onClose={onClose} />
        </motion.div>
      </div>
    </AnimatePresence>
  );
}