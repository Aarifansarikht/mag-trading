
import React from 'react';

import { Award, ShieldCheck } from 'lucide-react';
import { ACCREDITATIONS } from '@/utils/constants';

export const Accreditation: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50 dark:bg-brand-navy border-y border-gray-100 dark:border-white/5 transition-colors">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <ShieldCheck className="w-10 h-10 text-brand-green mx-auto mb-4" />
          <h3 className="text-2xl font-display font-bold text-brand-navy dark:text-white tracking-tight">Global Standards & Certifications</h3>
        </div>
        <div className="flex flex-wrap justify-center gap-12">
          {ACCREDITATIONS.map((acc, i) => (
            <div key={i} className="flex items-center space-x-3 opacity-60 hover:opacity-100 transition-all cursor-default">
              <Award className="text-brand-green" size={24} />
              <div>
                <p className="font-bold text-brand-navy dark:text-white text-sm leading-none">{acc.name}</p>
                <p className="text-[9px] uppercase font-bold text-gray-500 tracking-widest mt-1">{acc.authority}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
