import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import { Reveal } from './motion';

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const links = [
  { label: 'About Us', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

const socials = [
  { Icon: Facebook, label: 'Facebook' },
  { Icon: Twitter, label: 'Twitter' },
  { Icon: Linkedin, label: 'LinkedIn' },
  { Icon: Instagram, label: 'Instagram' },
];

export const Footer = () => (
  <footer className="relative bg-slate-950 text-white pt-16 pb-10 overflow-hidden" data-testid="site-footer">
    <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-red-600 to-transparent" />
    <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[40rem] h-64 rounded-full bg-red-700/15 blur-3xl" />
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="inline-block rounded-2xl bg-white p-3 mb-5">
              <img
                src="https://customer-assets.emergentagent.com/job_protect-rathod/artifacts/47e1lpb5_image.png"
                alt="Rathod Enterprise Logo"
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-slate-400 leading-relaxed">
              One Stop Solution For Fire Protection. Committed to creating a safe future for the next generations.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.id}>
                  <button
                    data-testid={`footer-link-${l.id}`}
                    onClick={() => go(l.id)}
                    className="group inline-flex items-center text-slate-400 hover:text-white transition-colors"
                  >
                    <span className="h-[2px] w-0 bg-red-500 mr-0 group-hover:w-5 group-hover:mr-2 transition-all duration-300" />
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-5">Follow Us</h4>
            <div className="flex space-x-3">
              {socials.map(({ Icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  aria-label={label}
                  data-testid={`footer-social-${label.toLowerCase()}`}
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="w-11 h-11 glass-dark rounded-xl flex items-center justify-center hover:bg-red-600 hover:border-red-600 hover:shadow-lg hover:shadow-red-600/40 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <div className="border-t border-white/10 pt-8 text-center">
        <p className="text-slate-400">© Copyright Rathod Enterprise 2022 | Design by Dhaval Rathod</p>
      </div>
    </div>
  </footer>
);
