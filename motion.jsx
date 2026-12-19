import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, y = 40, x = 0, scale = 1, className = '', ...rest }) => (
  <motion.div
    initial={{ opacity: 0, y, x, scale: scale === 1 ? 1 : 0.92 }}
    whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.8, delay, ease }}
    className={className}
    {...rest}
  >
    {children}
  </motion.div>
);

export const SectionHeader = ({ title, subtitle, light = false, align = 'center', testId }) => (
  <div className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`} data-testid={testId}>
    <Reveal>
      <h2 className={`text-4xl md:text-5xl font-bold mb-5 ${light ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </h2>
    </Reveal>
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay: 0.2, ease }}
      style={{ originX: align === 'center' ? 0.5 : 0 }}
      className={`h-1 w-24 rounded-full bg-gradient-to-r from-red-600 to-orange-400 mb-6 ${align === 'center' ? 'mx-auto' : ''}`}
    />
    {subtitle && (
      <Reveal delay={0.25}>
        <p className={`text-lg max-w-3xl ${align === 'center' ? 'mx-auto' : ''} ${light ? 'text-slate-300' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      </Reveal>
    )}
  </div>
);

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export const GlowButton = ({ children, className = '', onClick, variant = 'primary', type = 'button', disabled, ...rest }) => {
  const [ripples, setRipples] = useState([]);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const id = Date.now() + Math.random();
    setRipples((r) => [...r, { id, size, x: e.clientX - rect.left - size / 2, y: e.clientY - rect.top - size / 2 }]);
    setTimeout(() => setRipples((r) => r.filter((i) => i.id !== id)), 700);
    if (onClick) onClick(e);
  };

  const styles = {
    primary: 'bg-gradient-to-r from-red-600 to-red-500 text-white btn-glow',
    outline: 'border border-white/40 text-white glass-dark hover:bg-white hover:text-slate-900',
    green: 'bg-emerald-600 text-white hover:bg-emerald-500',
    ghost: 'border border-slate-300 text-slate-800 hover:border-red-600 hover:text-red-600',
  };

  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.04 }}
      whileTap={{ scale: disabled ? 1 : 0.96 }}
      onClick={handleClick}
      className={`btn-shine relative inline-flex items-center justify-center rounded-full px-7 py-3 font-semibold text-sm tracking-wide transition-colors disabled:opacity-60 ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
      {ripples.map((r) => (
        <span key={r.id} className="ripple-dot" style={{ width: r.size, height: r.size, left: r.x, top: r.y }} />
      ))}
    </motion.button>
  );
};

export const Tilt = ({ children, className = '', max = 8 }) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [max, -max]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-max, max]), { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
