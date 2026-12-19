import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../mock';
import { images } from '../lib/images';
import { SectionHeader, stagger } from './motion';

const tiles = [
  { img: images.hospitalA, caption: projects[0], span: 'md:col-span-2 md:row-span-2' },
  { img: images.plantA, caption: projects[10], span: '' },
  { img: images.hospitalC, caption: projects[2], span: '' },
  { img: images.campusB, caption: projects[8], span: 'md:row-span-2' },
  { img: images.hospitalB, caption: projects[5], span: '' },
  { img: images.plantC, caption: projects[11], span: 'md:col-span-2' },
  { img: images.buildingA, caption: projects[9], span: '' },
  { img: images.hospitalD, caption: projects[6], span: 'md:col-span-2' },
  { img: images.campusA, caption: projects[7], span: '' },
  { img: images.buildingB, caption: projects[3], span: '' },
];

const tileVariant = {
  hidden: { opacity: 0, scale: 0.92, y: 40 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export const Clients = () => (
  <section id="clients" className="relative py-28 bg-slate-950 overflow-hidden" data-testid="clients-section">
    <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[50rem] h-[24rem] rounded-full bg-red-700/20 blur-3xl" />
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader light title="Clients We Have Served" />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 grid-flow-row-dense auto-rows-[220px] gap-4"
      >
        {tiles.map((t, i) => (
          <motion.figure
            key={i}
            variants={tileVariant}
            data-testid={`client-tile-${i}`}
            className={`group relative overflow-hidden rounded-3xl cursor-pointer ring-1 ring-white/10 hover:ring-2 hover:ring-red-500 transition-shadow duration-500 hover:shadow-[0_0_50px_-8px_rgba(220,38,38,0.7)] ${t.span}`}
          >
            <img
              src={t.img}
              alt={t.caption}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent group-hover:from-red-950/90 transition-colors duration-500" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <div className="h-[3px] w-10 bg-red-500 rounded-full mb-3 group-hover:w-24 transition-all duration-500" />
              <figcaption className="text-white font-semibold leading-snug translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
                {t.caption}
              </figcaption>
            </div>
          </motion.figure>
        ))}
      </motion.div>
    </div>
  </section>
);
