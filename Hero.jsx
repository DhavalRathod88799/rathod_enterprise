import React, { useRef, useMemo } from 'react';
import { ArrowDown, Info } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GlowButton } from './motion';
import { images } from '../lib/images';

const ease = [0.22, 1, 0.36, 1];

const Embers = () => {
  const embers = useMemo(
    () =>
      Array.from({ length: 28 }).map((_, i) => ({
        id: i,
        left: `${(i * 37) % 100}%`,
        size: 2 + ((i * 5) % 5),
        duration: 7 + ((i * 3) % 9),
        delay: (i * 0.7) % 8,
        drift: ((i % 2 === 0 ? 1 : -1) * (20 + ((i * 11) % 60))),
      })),
    []
  );
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {embers.map((e) => (
        <motion.span
          key={e.id}
          className="absolute bottom-0 rounded-full bg-gradient-to-t from-red-600 to-amber-300"
          style={{ left: e.left, width: e.size, height: e.size, boxShadow: '0 0 12px 2px rgba(251,146,60,0.7)' }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: '-100vh', x: e.drift, opacity: [0, 1, 0.8, 0] }}
          transition={{ duration: e.duration, delay: e.delay, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
};

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const word = (text, delay) =>
    text.split(' ').map((w, i) => (
      <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.25em]">
        <motion.span
          className="inline-block"
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: delay + i * 0.12, ease }}
        >
          {w}
        </motion.span>
      </span>
    ));

  return (
    <section id="home" ref={ref} className="grain relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950" data-testid="hero-section">
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
        <img src={images.hero} alt="Fire Safety Equipment" className="w-full h-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/75 to-slate-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(220,38,38,0.35),transparent_60%)]" />
      <motion.div
        className="absolute -top-40 -left-40 w-[32rem] h-[32rem] rounded-full bg-red-600/20 blur-3xl"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-40 -right-40 w-[30rem] h-[30rem] rounded-full bg-blue-900/30 blur-3xl"
        animate={{ x: [0, -60, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Embers />

      <motion.div style={{ y: textY, opacity: fade }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-44 text-center">
        <div className="mb-10">
          <h1 data-testid="hero-title" className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 leading-[1.05]">
            {word('RATHOD ENTERPRISE', 0.2)}
          </h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.9, ease }}
            className="h-1 w-32 bg-gradient-to-r from-red-600 to-orange-400 rounded-full mx-auto mb-8"
          />
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0, ease }}
            className="text-2xl sm:text-3xl md:text-4xl bg-gradient-to-r from-red-500 via-orange-400 to-amber-300 bg-clip-text text-transparent font-bold mb-3"
          >
            We Serve to Save
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease }}
            className="text-xl sm:text-2xl text-slate-300 font-light"
          >
            One Stop Solution For Fire Protection.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5, ease }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <GlowButton data-testid="hero-about-btn" onClick={() => scrollToSection('about')} className="px-9 py-4 text-base">
            <Info className="w-5 h-5 mr-2" />
            More About Us
          </GlowButton>
          <GlowButton data-testid="hero-services-btn" variant="outline" onClick={() => scrollToSection('services')} className="px-9 py-4 text-base">
            Our Services
          </GlowButton>
        </motion.div>
      </motion.div>

      <motion.button
        data-testid="hero-scroll-down"
        onClick={() => scrollToSection('intro')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 2 }, y: { duration: 1.6, repeat: Infinity, delay: 2 } }}
        className="absolute bottom-40 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center text-white/80 hover:text-red-500 transition-colors"
      >
        <span className="text-xs tracking-widest uppercase mb-2">Scroll Down</span>
        <ArrowDown className="w-5 h-5" />
      </motion.button>
    </section>
  );
};
