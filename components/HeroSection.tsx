
import React from 'react';
import type { HeroData } from '../types';

const HeroSection: React.FC<{ heroData: HeroData }> = ({ heroData }) => {
  return (
    <section id="home" className="relative bg-white pt-20 pb-32">
        <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
            <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#c7d2fe,transparent)]"></div>
        </div>
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            {heroData.headline}
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            {heroData.subhead}
          </p>
          <a
            href="#contact"
            className="bg-primary-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            {heroData.cta}
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
