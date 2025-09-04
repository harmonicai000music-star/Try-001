
import React from 'react';
import type { ServicePackage } from '../types';
import { CheckIcon } from './icons/CheckIcon';

const ServiceCard: React.FC<{ service: ServicePackage; index: number }> = ({ service, index }) => {
  const isFeatured = index === 1;
  return (
    <div
      className={`relative rounded-2xl p-8 border ${isFeatured ? 'bg-primary-600 text-white border-primary-700 shadow-2xl' : 'bg-white border-slate-200 shadow-lg'} transition-transform duration-300 hover:scale-105`}
    >
      {isFeatured && (
        <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
          <span className="bg-secondary-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase">
            Most Popular
          </span>
        </div>
      )}
      <h3 className={`text-2xl font-bold mb-4 ${isFeatured ? 'text-white' : 'text-slate-900'}`}>
        {service.name}
      </h3>
      <p className={`text-4xl font-extrabold mb-6 ${isFeatured ? 'text-white' : 'text-slate-900'}`}>
        {service.price}
      </p>
      <ul className="space-y-4 mb-8">
        {service.features.map((feature, i) => (
          <li key={i} className="flex items-start">
            <CheckIcon className={`flex-shrink-0 w-6 h-6 mr-2 mt-1 ${isFeatured ? 'text-secondary-400' : 'text-primary-500'}`} />
            <span className={isFeatured ? 'text-primary-50' : 'text-slate-600'}>{feature}</span>
          </li>
        ))}
      </ul>
      <p className={`font-semibold mb-8 h-12 ${isFeatured ? 'text-primary-100' : 'text-slate-700'}`}>
        <strong>Outcome:</strong> {service.outcome}
      </p>
      <a
        href="#contact"
        className={`w-full text-center block font-bold py-3 px-6 rounded-full transition-colors duration-300 ${isFeatured ? 'bg-white text-primary-600 hover:bg-primary-50' : 'bg-primary-600 text-white hover:bg-primary-700'}`}
      >
        {service.cta}
      </a>
    </div>
  );
};


const ServicesSection: React.FC<{ servicesData: ServicePackage[] }> = ({ servicesData }) => {
  return (
    <section id="services" className="py-20 bg-slate-100">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">Services Tailored For Growth</h2>
          <p className="mt-4 text-lg text-slate-600">
            From startups to established brands, I offer scalable solutions to elevate your digital presence.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
