
import React from 'react';
import type { AboutData, PersonalInfo } from '../types';

const AboutSection: React.FC<{ aboutData: AboutData; personalInfo: PersonalInfo }> = ({ aboutData, personalInfo }) => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-2">
            <div className="w-full aspect-square rounded-2xl bg-slate-200 p-4 shadow-lg">
                <img src="https://picsum.photos/seed/oseialbert/600/600" alt="Osei Albert" className="w-full h-full object-cover rounded-xl"/>
            </div>
          </div>
          <div className="lg:col-span-3">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">About Me</h2>
            <div className="prose prose-lg text-slate-600 max-w-none space-y-4">
              {aboutData.text.split('\\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8">
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block bg-secondary-500 text-white px-8 py-3 rounded-full font-bold hover:bg-secondary-600 transition-all duration-300 shadow-md hover:shadow-lg">
                    Connect on LinkedIn
                </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
