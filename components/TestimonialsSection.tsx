
import React from 'react';
import type { Testimonial } from '../types';

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
    <p className="text-slate-600 italic mb-6">"{testimonial.quote}"</p>
    <div className="font-bold text-slate-900">{testimonial.author}</div>
    <div className="text-sm text-primary-600 font-medium">{testimonial.company}</div>
  </div>
);

const TestimonialsSection: React.FC<{ testimonialsData: Testimonial[] }> = ({ testimonialsData }) => {
  return (
    <section id="testimonials" className="py-20 bg-slate-100">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">What My Clients Say</h2>
          <p className="mt-4 text-lg text-slate-600">
            Building strong relationships and delivering results that matter.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
