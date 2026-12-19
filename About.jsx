import React, { useRef } from 'react';
import { Building2, Shield, Users, Star, GraduationCap } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { aboutCards } from '../mock';
import { Reveal, SectionHeader, stagger, fadeUp } from './motion';
import { images } from '../lib/images';

const iconMap = { Building2, Shield, Users, Star, GraduationCap };

export const About = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section id="about" ref={ref} className="py-28 bg-slate-50 relative overflow-hidden" data-testid="about-section">
      <motion.div style={{ y }} className="absolute inset-[-10%] z-0">
        <img src={images.extinguisherWall} alt="Industrial Safety Equipment" className="w-full h-full object-cover opacity-[0.06]" />
      </motion.div>
      <div className="absolute -top-24 right-0 w-96 h-96 rounded-full bg-red-500/10 blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          title="About Us"
          subtitle="Committed to excellence in fire safety solutions with a focus on innovation, reliability, and client satisfaction."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {aboutCards.map((card, index) => {
            const IconComponent = iconMap[card.icon];
            const feature = index === 0;
            const wide = index === 0 || index === 4;
            return (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                data-testid={`about-card-${index}`}
                className={`group relative overflow-hidden rounded-3xl p-8 lg:p-10 transition-shadow duration-500 ${
                  wide ? 'lg:col-span-2' : ''
                } ${
                  feature
                    ? 'bg-slate-900 text-white shadow-2xl'
                    : 'bg-white border border-slate-200 shadow-md hover:shadow-2xl hover:border-red-200'
                }`}
              >
                {feature && (
                  <>
                    <img src={images.firefighter} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-110 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900/90 to-red-900/60" />
                  </>
                )}
                {!feature && (
                  <div className="absolute -right-12 -bottom-12 w-44 h-44 rounded-full bg-red-500/10 scale-0 group-hover:scale-100 transition-transform duration-700" />
                )}
                <div className="relative">
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 ${
                      feature ? 'bg-red-600 shadow-lg shadow-red-600/40' : 'bg-red-50 group-hover:bg-red-600'
                    }`}
                  >
                    <IconComponent className={`w-7 h-7 transition-colors duration-500 ${feature ? 'text-white' : 'text-red-600 group-hover:text-white'}`} />
                  </div>
                  <h3 className={`text-xl lg:text-2xl font-bold mb-3 ${feature ? 'text-white' : 'text-slate-900'}`}>{card.title}</h3>
                  <p className={`leading-relaxed ${feature ? 'text-slate-300' : 'text-slate-600'}`}>{card.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
