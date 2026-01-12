
import { CATEGORIES } from '@/utils/constants';
import React from 'react';


const Categories: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-brand-navy font-display font-bold text-3xl flex items-center">
            <span className="w-2 h-2 bg-brand-gold rounded-full mr-3"></span>
            Product Categories
          </h2>
          <div className="flex space-x-2">
             <div className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center text-gray-400 cursor-pointer">←</div>
             <div className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center text-gray-400 cursor-pointer">→</div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, i) => (
            <div key={i} className="bg-[#F8F9FA] p-8 rounded-3xl border border-transparent hover:border-brand-gold/20 transition-all group">
              <div className="mb-6 opacity-60 group-hover:opacity-100 transition-opacity">
                {cat.icon}
              </div>
              <h3 className="text-brand-navy font-bold text-lg mb-3">{cat.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {cat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
