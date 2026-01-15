'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { matches, Match } from '@/data/matches';
import { format } from 'date-fns';
import Image from 'next/image';
import MatchModal from './MatchModal';

export default function MatchSchedule() {
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [filter, setFilter] = useState<string>('All');

  const stages = ['All', 'Group Stage', 'Round of 32', 'Round of 16', 'Quarter-finals', 'Semi-finals', 'Final'];
  const filteredMatches = filter === 'All' 
    ? matches 
    : matches.filter(m => m.stage === filter);

  const getFlagPath = (code: string) => {
    if (code === 'xx') return '/country/default.png';
    return `/country/${code}.png`;
  };

  return (
    <section id="matches" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Match Schedule
          </h2>
          <p className="text-gray-400 text-lg">Select a match to view details and purchase tickets</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {stages.map((stage) => (
            <button
              key={stage}
              onClick={() => setFilter(stage)}
              className={`px-6 py-2 rounded-full transition-all ${
                filter === stage
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white'
                  : 'bg-white/10 hover:bg-white/20 text-gray-300'
              }`}
            >
              {stage}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMatches.map((match, index) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-md rounded-xl p-6 hover:bg-white/10 transition-all cursor-pointer border border-white/10"
              onClick={() => setSelectedMatch(match)}
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-green-400 text-sm font-semibold">{match.stage}</span>
                <span className="text-gray-400 text-sm">
                  {format(new Date(match.date), 'MMM d, yyyy')} • {match.time}
                </span>
              </div>

              <div className="flex items-center justify-center space-x-4 mb-4">
                <div className="flex flex-col items-center">
                  {match.team1Code !== 'xx' ? (
                    <div className="relative w-16 h-16 mb-2">
                      <Image
                        src={getFlagPath(match.team1Code)}
                        alt={match.team1}
                        fill
                        className="object-contain rounded"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/country/default.png';
                        }}
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 bg-white/10 rounded mb-2 flex items-center justify-center">
                      <span className="text-xs">TBD</span>
                    </div>
                  )}
                  <span className="text-sm font-medium">{match.team1}</span>
                </div>

                <span className="text-2xl font-bold">VS</span>

                <div className="flex flex-col items-center">
                  {match.team2Code !== 'xx' ? (
                    <div className="relative w-16 h-16 mb-2">
                      <Image
                        src={getFlagPath(match.team2Code)}
                        alt={match.team2}
                        fill
                        className="object-contain rounded"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/country/default.png';
                        }}
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 bg-white/10 rounded mb-2 flex items-center justify-center">
                      <span className="text-xs">TBD</span>
                    </div>
                  )}
                  <span className="text-sm font-medium">{match.team2}</span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 mt-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">
                    {match.venue}, {match.city}
                  </span>
                  <span className="text-green-400 font-semibold">
                    ${match.price}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {selectedMatch && (
        <MatchModal match={selectedMatch} onClose={() => setSelectedMatch(null)} />
      )}
    </section>
  );
}