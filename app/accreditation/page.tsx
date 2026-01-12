
"use client"
import { ACCREDITATIONS } from '@/utils/constants';
import { motion } from 'framer-motion';

import { Award, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Page() {
  return <div className="pt-32 pb-20 bg-white dark:bg-brand-navy transition-colors">
      <section className="container mx-auto px-6 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl"
        >
          <h2 className="text-brand-green font-display font-bold text-lg uppercase tracking-[0.4em] mb-8 italic">— QUALITY CONTROL</h2>
          <h1 className="text-6xl md:text-[10vw] font-display font-black leading-[0.8] tracking-tighter mb-12 text-brand-navy dark:text-white">
            CERTIFIED <br /> <span className="text-gray-300">RELIABILITY.</span>
          </h1>
          <p className="text-2xl text-gray-500 dark:text-gray-400 max-w-2xl font-light leading-relaxed">
            Every product that leaves our Doha and Dubai facilities undergoes rigorous metallurgical and mechanical testing to ensure compliance with global engineering standards.
          </p>
        </motion.div>
      </section>

      {/* Grid of Certifications */}
      <section className="container mx-auto px-6 mb-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {ACCREDITATIONS.map((acc, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-16 bg-gray-50 dark:bg-brand-deep border border-gray-100 dark:border-white/5 group hover:border-brand-green transition-all duration-500"
            >
              <Award className="text-brand-green mb-8 group-hover:scale-110 transition-transform" size={64} strokeWidth={1} />
              <h3 className="text-4xl font-display font-bold text-brand-navy dark:text-white tracking-tighter mb-4">{acc.name}</h3>
              <p className="text-lg text-brand-green font-display font-bold uppercase tracking-[0.2em] mb-8">{acc.authority}</p>
              <p className="text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-8">
                Verification of our systematic approach to management and production consistency, audited annually by international regulatory bodies.
              </p>
              <div className="flex items-center space-x-3 text-brand-navy dark:text-white font-bold text-sm tracking-widest uppercase italic">
                <CheckCircle2 size={16} className="text-brand-green" />
                <span>Verified Status: Active</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Ticker for Authority Partners */}
      <section className="py-20 border-t border-b border-gray-100 dark:border-white/5 overflow-hidden">
        <div className="ticker-container">
           <div className="ticker-content flex space-x-32 items-center">
             {['ASTM INTERNATIONAL', 'ISO COMPLIANT', 'CIVIL DEFENSE QATAR', 'GCC ACCREDITED', 'ASTM INTERNATIONAL', 'ISO COMPLIANT', 'CIVIL DEFENSE QATAR', 'GCC ACCREDITED'].map((item, i) => (
               <span key={i} className="text-brand-navy dark:text-white font-display font-black text-4xl opacity-20 whitespace-nowrap tracking-tighter italic">
                 {item}
               </span>
             ))}
           </div>
        </div>
      </section>

      {/* Audit Statement */}
      <section className="py-40 bg-brand-navy text-white text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <ShieldCheck size={80} strokeWidth={1} className="text-brand-green mx-auto mb-12" />
          <h2 className="text-5xl font-display font-black tracking-tighter italic mb-12">ZERO COMPROMISE POLICY</h2>
          <p className="text-2xl text-gray-400 font-light leading-relaxed mb-16">
            We maintain in-house laboratory facilities to conduct stress testing, chemical analysis, and load simulation. Our internal audit team operates independently of the production line to ensure objective quality assessment.
          </p>
          <button className="px-12 py-5 bg-brand-green text-white font-display font-bold text-sm tracking-[0.3em] uppercase hover:bg-brand-green-light transition-all shadow-2xl shadow-brand-green/20">
            REQUEST COMPLIANCE CERTIFICATE
          </button>
        </div>
      </section>
    </div>;
}
