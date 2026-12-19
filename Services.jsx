import React, { useRef } from 'react';
import { Bell, Droplet, Lightbulb, ClipboardCheck, AlertTriangle, Flame } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { services } from '../mock';
import { Reveal, SectionHeader } from './motion';
import { images } from '../lib/images';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

const iconMap = {
  Bell,
  Droplet,
  FireExtinguisher: Flame,
  Lightbulb,
  DoorOpen: AlertTriangle,
  ClipboardCheck,
  AlertTriangle,
  Plug: Flame,
};

export const Services = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section id="services" ref={ref} className="grain relative py-28 bg-slate-950 overflow-hidden" data-testid="services-section">
      <motion.div style={{ y }} className="absolute inset-[-10%]">
        <img src={images.heroFire} alt="" className="w-full h-full object-cover opacity-[0.12]" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/80 to-slate-950" />
      <div className="absolute top-1/3 -left-40 w-[28rem] h-[28rem] rounded-full bg-red-600/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          light
          title="Our Services"
          subtitle="Comprehensive fire safety solutions designed to protect your property and save lives."
        />

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="flex flex-col gap-4">
            {services.map((service, i) => {
              const IconComponent = iconMap[service.icon] || Bell;
              return (
                <Reveal key={service.id} delay={i * 0.06} y={30}>
                  <AccordionItem
                    value={`item-${service.id}`}
                    data-testid={`service-item-${service.id}`}
                    className="group glass-dark rounded-2xl border overflow-hidden transition-all duration-500 hover:border-red-500/60 hover:bg-white/[0.08] data-[state=open]:border-red-500/70 data-[state=open]:bg-white/[0.09] data-[state=open]:shadow-[0_0_40px_-10px_rgba(220,38,38,0.55)]"
                  >
                    <AccordionTrigger
                      data-testid={`service-trigger-${service.id}`}
                      className="px-5 sm:px-6 py-5 hover:no-underline [&>svg]:text-white/70 [&>svg]:h-5 [&>svg]:w-5"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center shadow-lg shadow-red-900/40 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-left text-base sm:text-lg font-semibold text-white">{service.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-5 sm:px-6 pb-6 pt-1">
                      <p className="text-slate-300 leading-relaxed text-base sm:pl-16">{service.description}</p>
                    </AccordionContent>
                  </AccordionItem>
                </Reveal>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
