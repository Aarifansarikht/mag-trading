
"use client";

import React from 'react';

import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { WHY_CHOOSE_US } from '@/utils/constants';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-40 bg-white dark:bg-brand-navy transition-colors">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-40">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-brand-green font-display font-bold text-lg uppercase tracking-[0.4em] mb-8 italic">— OUR CAPABILITIES</h2>
              <h3 className="text-6xl md:text-8xl font-display font-black leading-[0.9] text-brand-navy dark:text-white tracking-tighter mb-12">
                BUILT ON <br /> <span className="text-gray-400">UNWAVERING</span> <br /> PRECISION.
              </h3>
            </motion.div>
          </div>
          <div className="pt-8">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl text-gray-600 dark:text-gray-400 leading-relaxed font-light mb-12"
            >
              MAG Group sets the regional benchmark for industrial engineering. Our facilities in Qatar and Dubai operate with surgical precision, delivering structural integrity for the most demanding infrastructure.
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
               <div>
                  <h4 className="font-display font-bold text-4xl text-brand-green mb-4">25+</h4>
                  <p className="text-gray-500 uppercase tracking-widest text-[10px] font-black">Years of Legacy</p>
               </div>
               <div>
                  <h4 className="font-display font-bold text-4xl text-brand-green mb-4">1500+</h4>
                  <p className="text-gray-500 uppercase tracking-widest text-[10px] font-black">Success Stories</p>
               </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1px bg-gray-100 dark:bg-white/10">
          {WHY_CHOOSE_US.map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white dark:bg-brand-navy p-12 hover:bg-gray-50 dark:hover:bg-brand-deep transition-all group relative"
            >
              <div className="text-brand-green mb-10 group-hover:scale-110 transition-transform duration-500">
                {React.cloneElement(item.icon as React.ReactElement<any>, { size: 48, strokeWidth: 1.5 })}
              </div>
              <h4 className="text-3xl font-display font-bold mb-6 dark:text-white text-brand-navy leading-tight">{item.title}</h4>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-light">{item.desc}</p>
              
              <div className="absolute bottom-12 right-12 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="text-brand-green" size={24} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
