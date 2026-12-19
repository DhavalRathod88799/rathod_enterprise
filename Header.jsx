import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { GlowButton } from './motion';

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Projects', id: 'projects' },
  { label: 'Team', id: 'team' },
  { label: 'Contact', id: 'contact' },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      const y = window.scrollY + 140;
      let current = 'home';
      navItems.forEach((n) => {
        const el = document.getElementById(n.id);
        if (el && el.offsetTop <= y) current = n.id;
      });
      setActive(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (!element) return;
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
      setTimeout(() => element.scrollIntoView({ behavior: 'smooth', block: 'start' }), 400);
    } else {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      data-testid="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.08)]'
          : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center transition-all duration-500 ${isScrolled ? 'h-16' : 'h-20'}`}>
          <motion.div whileHover={{ scale: 1.03 }} className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('home')}>
            <img
              src="https://customer-assets.emergentagent.com/job_protect-rathod/artifacts/47e1lpb5_image.png"
              alt="Rathod Enterprise Logo"
              data-testid="header-logo"
              className={`w-auto object-contain transition-all duration-500 ${isScrolled ? 'h-12' : 'h-16'}`}
            />
          </motion.div>

          <nav className="hidden lg:flex items-center space-x-9">
            {navItems.map((item) => (
              <button
                key={item.id}
                data-testid={`nav-${item.id}`}
                onClick={() => scrollToSection(item.id)}
                className={`relative py-2 font-semibold text-sm transition-colors duration-300 ${
                  active === item.id ? 'text-red-600' : 'text-slate-700 hover:text-red-600'
                }`}
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[3px] rounded-full bg-gradient-to-r from-red-600 to-orange-400"
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex items-center">
            <GlowButton data-testid="header-cta" onClick={() => scrollToSection('contact')}>
              <Phone className="w-4 h-4 mr-2" />
              Get In Touch
            </GlowButton>
          </div>

          <button
            data-testid="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-red-600"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <motion.div style={{ scaleX: progress }} className="absolute bottom-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-red-600 via-orange-500 to-amber-400" />

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-t border-slate-200"
            data-testid="mobile-menu"
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  data-testid={`mobile-nav-${item.id}`}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-4 py-3 text-slate-700 hover:bg-red-50 hover:text-red-600 rounded-xl font-semibold transition-colors"
                >
                  {item.label}
                </motion.button>
              ))}
              <GlowButton className="w-full" onClick={() => scrollToSection('contact')}>
                <Phone className="w-4 h-4 mr-2" />
                Get In Touch
              </GlowButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
