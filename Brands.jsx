import React from 'react';
import { brands } from '../mock';
import { SectionHeader, Reveal } from './motion';

const Row = ({ items, dir }) => (
  <div className="overflow-hidden">
    <div className={`flex w-max gap-5 ${dir === 'left' ? 'marquee-left' : 'marquee-right'}`}>
      {[...items, ...items].map((brand, i) => (
        <div
          key={i}
          data-testid={`brand-tile-${i}`}
          className="group flex items-center justify-center min-w-[240px] h-28 px-8 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-gradient-to-br hover:from-red-600 hover:to-blue-900 hover:border-transparent hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
        >
          <span className="text-xl font-extrabold tracking-tight text-slate-400 group-hover:text-white transition-colors duration-500 whitespace-nowrap">
            {brand.name}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export const Brands = () => {
  const half = Math.ceil(brands.length / 2);
  return (
    <section className="py-28 bg-white overflow-hidden" data-testid="brands-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Brands We Have Had the Privilege to Work With" />
      </div>
      <div className="marquee-wrap space-y-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <Row items={brands.slice(0, half)} dir="left" />
        <Row items={brands.slice(half)} dir="right" />
      </div>
      <Reveal className="text-center mt-12">
        <p className="text-2xl font-semibold text-slate-700">And Many More…</p>
      </Reveal>
    </section>
  );
};
