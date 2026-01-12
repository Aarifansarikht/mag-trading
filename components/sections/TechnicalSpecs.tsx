
import { TECHNICAL_SPECS } from '@/utils/constants';
import React from 'react';


const TechnicalSpecs: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap gap-3 justify-center max-w-5xl mx-auto">
          {TECHNICAL_SPECS.map((spec, i) => (
            <div key={i} className="px-5 py-3 rounded-xl border border-gray-100 text-gray-500 text-sm font-medium hover:bg-brand-navy hover:text-white hover:border-brand-navy transition-all cursor-default">
              {spec}
            </div>
          ))}
          <div className="px-5 py-3 rounded-xl bg-brand-navy text-white text-sm font-bold flex items-center space-x-2 cursor-pointer">
            <span>View All Specs</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicalSpecs;
