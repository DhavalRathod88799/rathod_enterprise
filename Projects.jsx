import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { projects } from '../mock';
import { SectionHeader, Reveal, stagger, fadeUp } from './motion';

export const Projects = () => (
  <section id="projects" className="relative py-28 bg-white overflow-hidden" data-testid="projects-section">
    <div className="absolute top-20 -right-32 w-96 h-96 rounded-full bg-blue-900/10 blur-3xl" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <SectionHeader
        title="Recent Works & Projects"
        subtitle="Successfully delivered fire safety solutions to prestigious organizations across India."
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14"
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            data-testid={`project-card-${index}`}
            className="group relative overflow-hidden rounded-2xl bg-slate-50 p-6 border border-slate-200 hover:border-transparent hover:shadow-[0_20px_50px_-15px_rgba(220,38,38,0.45)] transition-[box-shadow,border-color] duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <span className="absolute -right-2 -top-4 text-8xl font-black text-slate-200/70 group-hover:text-white/10 transition-colors duration-500 select-none" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="relative flex items-start space-x-3">
              <CheckCircle2 className="w-6 h-6 text-red-600 group-hover:text-white flex-shrink-0 mt-0.5 transition-colors duration-500" />
              <p className="text-slate-800 group-hover:text-white font-semibold transition-colors duration-500">{project}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <Reveal className="text-center">
        <motion.div
          whileHover={{ scale: 1.06 }}
          className="shimmer-bg inline-block bg-gradient-to-r from-red-600 via-blue-900 to-red-600 text-white px-10 py-4 rounded-full text-xl font-bold shadow-xl shadow-red-900/20"
        >
          Many More…
        </motion.div>
      </Reveal>
    </div>
  </section>
);
