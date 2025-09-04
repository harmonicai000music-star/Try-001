
import React from 'react';
import type { PersonalInfo } from '../types';

const Footer: React.FC<{ personalInfo: PersonalInfo }> = ({ personalInfo }) => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
                 <h3 className="text-xl font-bold text-white mb-2">{personalInfo.name}</h3>
                 <p className="text-slate-400">Digital Media & Graphic Design Specialist</p>
            </div>
            <div>
                <h4 className="font-semibold text-white mb-3">Contact</h4>
                <ul className="space-y-2">
                    <li><a href={`mailto:${personalInfo.email}`} className="hover:text-primary-400 transition-colors">{personalInfo.email}</a></li>
                    <li><a href={`tel:${personalInfo.phone}`} className="hover:text-primary-400 transition-colors">{personalInfo.phone}</a></li>
                </ul>
            </div>
             <div>
                <h4 className="font-semibold text-white mb-3">Connect</h4>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition-colors">LinkedIn</a>
            </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-700 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
