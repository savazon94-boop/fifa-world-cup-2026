'use client';

import { motion } from 'framer-motion';
import { Users, Globe, Award, Clock, MapPin as MapPinIcon } from 'lucide-react';

export default function WorldCupInfo() {
  const stats = [
    {
      icon: Users,
      number: '48',
      label: 'Participating Teams',
      description: 'Expanded format with 48 teams competing for glory',
    },
    {
      icon: Globe,
      number: '16',
      label: 'Host Cities',
      description: 'Across United States, Canada, and Mexico',
    },
    {
      icon: Award,
      number: '104',
      label: 'Total Matches',
      description: 'The biggest World Cup tournament in history',
    },
    {
      icon: Clock,
      number: '39',
      label: 'Days of Action',
      description: 'June 11 - July 19, 2026',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            About FIFA World Cup 2026
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            The first World Cup to feature 48 teams, hosted across North America. Experience football history in the making.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-green-500/50 transition-all text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold mb-2">{stat.label}</div>
                <div className="text-sm text-gray-400">{stat.description}</div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10"
          >
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              <MapPinIcon className="w-6 h-6 mr-2 text-green-400" />
              Host Cities & Venues
            </h3>
            <p className="text-gray-300 mb-4">
              The tournament will be played across 16 world-class venues in three countries:
            </p>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                <strong className="text-white">United States:</strong> 11 cities including New York, Los Angeles, Dallas, Atlanta
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                <strong className="text-white">Canada:</strong> 2 cities - Toronto and Vancouver
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-red-400 rounded-full mr-3"></span>
                <strong className="text-white">Mexico:</strong> 3 cities including Mexico City, Guadalajara, Monterrey
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10"
          >
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              <Award className="w-6 h-6 mr-2 text-yellow-400" />
              Tournament Format
            </h3>
            <p className="text-gray-300 mb-4">
              The expanded format features:
            </p>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                12 groups of 4 teams each (48 teams total)
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                Top 2 teams from each group + 8 best third-placed teams advance
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                Round of 32, Round of 16, Quarter-finals, Semi-finals, and Final
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                More matches, more excitement, more opportunities to witness history
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}