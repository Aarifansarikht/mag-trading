
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '@/utils/constants';


export const Process: React.FC = () => {
  return (
    <section className="py-40 bg-brand-navy text-white overflow-hidden transition-colors">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start mb-32 gap-12">
           <div className="max-w-2xl">
             <h2 className="text-brand-green font-display font-bold text-lg uppercase tracking-[0.4em] mb-8 italic">— LIFECYCLE</h2>
             <h3 className="text-6xl md:text-[8vw] font-display font-black leading-[0.8] tracking-tighter mb-10">
               PRECISION <br /> WORKFLOW.
             </h3>
           </div>
           <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light max-w-lg lg:pt-12">
             Our process is a technical ritual. From initial CAD analysis to the final metallurgical quality check, every stage is audited for absolute excellence.
           </p>
        </div>

        <div className="space-y-1px bg-white/5 border-t border-b border-white/5">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="group grid grid-cols-1 lg:grid-cols-12 items-center py-20 px-8 hover:bg-brand-green transition-colors duration-500 cursor-default"
            >
              <div className="lg:col-span-1">
                 <span className="text-4xl font-display font-black text-white/20 group-hover:text-white/50">0{i+1}</span>
              </div>
              <div className="lg:col-span-5 mb-8 lg:mb-0">
                 <h4 className="text-5xl md:text-7xl font-display font-bold tracking-tighter group-hover:translate-x-6 transition-transform duration-500">{step.title}</h4>
              </div>
              <div className="lg:col-span-4 lg:col-start-8">
                 <p className="text-xl text-gray-500 group-hover:text-white/80 font-light leading-relaxed">
                   {step.desc}
                 </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
