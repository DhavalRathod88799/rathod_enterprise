import React from 'react';
import { Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { team } from '../mock';
import { SectionHeader, Tilt, stagger, fadeUp } from './motion';

export const Team = () => (
  <section id="team" className="relative py-28 bg-slate-50 overflow-hidden" data-testid="team-section">
    <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-red-500/10 blur-3xl" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <SectionHeader title="Our Team" subtitle="Meet the dedicated professionals committed to your safety." />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {team.map((member, index) => (
          <motion.div key={index} variants={fadeUp}>
            <Tilt max={6}>
              <div
                data-testid={`team-card-${index}`}
                className="group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-[0_25px_60px_-15px_rgba(220,38,38,0.4)] transition-shadow duration-500"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                  <p className="text-red-600 font-semibold mb-4">{member.role}</p>
                  <button
                    data-testid={`team-call-${index}`}
                    onClick={() => window.open(`tel:${member.phone}`)}
                    className="btn-shine w-full inline-flex items-center justify-center rounded-full border border-slate-300 py-2.5 text-sm font-semibold text-slate-700 hover:bg-red-600 hover:border-red-600 hover:text-white transition-colors duration-300"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    {member.phone}
                  </button>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-red-600 to-orange-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
              </div>
            </Tilt>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);
