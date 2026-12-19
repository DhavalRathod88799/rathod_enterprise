import React from 'react';
import { Flame, Shield, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';
import { Reveal, Tilt } from './motion';

const items = [
  {
    Icon: Flame,
    title: 'Fire Safety Installation',
    text: "Expert installation of comprehensive fire safety systems tailored to your facility's specific needs.",
    accent: 'from-red-600 to-orange-500',
  },
  {
    Icon: Wrench,
    title: 'Maintenance Services',
    text: 'Regular maintenance and inspection services to ensure your fire safety systems operate flawlessly.',
    accent: 'from-blue-900 to-blue-600',
  },
  {
    Icon: Shield,
    title: 'Equipment Trading',
    text: 'Supply and trading of premium fire safety equipment from leading manufacturers worldwide.',
    accent: 'from-red-600 to-orange-500',
  },
];

export const Intro = () => (
  <section id="intro" className="relative flow-root bg-slate-50 pb-24" data-testid="intro-section">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-28">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {items.map(({ Icon, title, text, accent }, i) => (
          <Reveal key={title} delay={i * 0.15} y={60}>
            <Tilt>
              <motion.div
                whileHover={{ y: -8 }}
                data-testid={`intro-card-${i}`}
                className="group relative h-full overflow-hidden rounded-3xl bg-white/95 backdrop-blur-xl border border-white p-8 text-center shadow-[0_20px_60px_-15px_rgba(15,23,42,0.25)]"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent} origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
                <div className={`absolute -right-10 -top-10 w-40 h-40 rounded-full bg-gradient-to-br ${accent} opacity-0 group-hover:opacity-15 blur-2xl transition-opacity duration-500`} />
                <div className={`relative inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${accent} shadow-lg mb-6 group-hover:rotate-6 group-hover:scale-110 transition-transform duration-500`}>
                  <Icon className="w-9 h-9 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
                <p className="text-slate-600 leading-relaxed">{text}</p>
              </motion.div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
