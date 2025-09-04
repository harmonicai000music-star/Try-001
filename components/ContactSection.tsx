
import React, { useState } from 'react';
import type { FinalCta, FormAutoReplyData } from '../types';

const ContactSection: React.FC<{ finalCta: FinalCta; formAutoReply: FormAutoReplyData }> = ({ finalCta, formAutoReply }) => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
        setSubmitted(true);
        setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-slate-100">
      <div className="container mx-auto px-6">
        <div className="bg-primary-600 rounded-2xl shadow-2xl p-8 md:p-12 lg:p-16 text-white text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">{finalCta.headline}</h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Let's discuss how my skills can benefit your business. Fill out the form below to get started.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6 text-left max-w-xl mx-auto">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-primary-100 mb-1">Name</label>
                  <input type="text" name="name" id="name" required className="w-full bg-primary-500/50 border border-primary-400 rounded-lg px-4 py-2 text-white placeholder-primary-200 focus:ring-2 focus:ring-secondary-400 focus:outline-none"/>
                </div>
                 <div>
                  <label htmlFor="email" className="block text-sm font-medium text-primary-100 mb-1">Email</label>
                  <input type="email" name="email" id="email" required className="w-full bg-primary-500/50 border border-primary-400 rounded-lg px-4 py-2 text-white placeholder-primary-200 focus:ring-2 focus:ring-secondary-400 focus:outline-none"/>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-primary-100 mb-1">Message</label>
                <textarea name="message" id="message" rows={4} required className="w-full bg-primary-500/50 border border-primary-400 rounded-lg px-4 py-2 text-white placeholder-primary-200 focus:ring-2 focus:ring-secondary-400 focus:outline-none"></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-secondary-500 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300 hover:bg-secondary-600 disabled:bg-secondary-400 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : finalCta.cta}
              </button>
            </form>
          ) : (
            <div className="bg-green-100 text-green-800 p-6 rounded-lg text-left">
                <h3 className="font-bold text-xl mb-2">Thank you!</h3>
                <p>{formAutoReply.text}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
