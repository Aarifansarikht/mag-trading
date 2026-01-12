
"use client"
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MoveRight } from 'lucide-react';

export default function Page() {
    const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return  <div className="pt-24 lg:pt-32 pb-20 bg-white dark:bg-brand-navy transition-colors">
      <section className="container mx-auto px-4 lg:px-12 mb-20 lg:mb-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-7xl"
        >
          <h2 className="text-brand-green font-display font-bold text-[10px] lg:text-sm uppercase tracking-[0.4em] mb-6 italic">— ENQUIRIES</h2>
          <h1 className="text-4xl md:text-7xl lg:text-[clamp(3rem,8vw,8rem)] font-display font-black leading-[0.9] tracking-tighter mb-10 text-brand-navy dark:text-white">
            START THE <br className="hidden lg:block" /> <span className="text-gray-300">DIALOGUE.</span>
          </h1>
        </motion.div>
      </section>

      <section className="container mx-auto px-4 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
        {/* Info Column */}
        <div className="lg:col-span-5 space-y-16 lg:space-y-20">
          <div className="space-y-10 lg:space-y-12">
            <div>
              <p className="text-brand-green text-[9px] font-black uppercase tracking-[0.5em] mb-3 italic">Corporate Hub - Qatar</p>
              <h3 className="text-3xl lg:text-4xl font-display font-bold text-brand-navy dark:text-white tracking-tighter mb-3">DOHA</h3>
              <p className="text-lg text-gray-500 font-light leading-relaxed max-w-xs">
                Industrial Area, Street 24 <br /> 
                PO Box 12345, Qatar
              </p>
              <p className="text-xl lg:text-2xl font-display font-bold text-brand-navy dark:text-white mt-4 underline decoration-brand-green">+974 4444 0000</p>
            </div>
            <div>
              <p className="text-brand-green text-[9px] font-black uppercase tracking-[0.5em] mb-3 italic">Regional Logistics - UAE</p>
              <h3 className="text-3xl lg:text-4xl font-display font-bold text-brand-navy dark:text-white tracking-tighter mb-3">DUBAI</h3>
              <p className="text-lg text-gray-500 font-light leading-relaxed max-w-xs">
                Jebel Ali Industrial Area 1 <br /> 
                Dubai, UAE
              </p>
              <p className="text-xl lg:text-2xl font-display font-bold text-brand-navy dark:text-white mt-4 underline decoration-brand-green">+971 4 444 0000</p>
            </div>
          </div>
          
          <div className="pt-10 lg:pt-20 border-t border-gray-100 dark:border-white/5">
             <p className="text-brand-green text-[9px] font-black uppercase tracking-[0.5em] mb-6 italic">Social Network</p>
             <div className="flex flex-col space-y-3">
                {['LinkedIn', 'Instagram', 'Twitter'].map(s => (
                  <a key={s} href="#" className="text-2xl lg:text-3xl font-display font-bold text-brand-navy dark:text-white hover:text-brand-green transition-colors decoration-brand-green/10 underline-offset-8 hover:underline">
                    {s}
                  </a>
                ))}
             </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7">
          <div className="bg-gray-50 dark:bg-brand-deep p-8 lg:p-20 border border-gray-100 dark:border-white/5">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 lg:py-20"
              >
                <CheckCircle2 size={64} className="text-brand-green mx-auto mb-8" />
                <h2 className="text-4xl lg:text-5xl font-display font-bold text-brand-navy dark:text-white tracking-tighter mb-6">TRANSMITTED.</h2>
                <p className="text-base lg:text-xl text-gray-500 font-light mb-10 leading-relaxed">
                  Your project data has been received. Expect a technical response within one business day.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="font-display font-bold text-base lg:text-lg text-brand-green underline underline-offset-8"
                >
                  SEND ANOTHER ENQUIRY
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10 lg:space-y-12">
                <div className="space-y-8 lg:space-y-10">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                      <div className="space-y-2 border-b border-gray-200 dark:border-white/10 pb-4">
                        <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 italic">Full Name</label>
                        <input required type="text" className="w-full bg-transparent text-xl lg:text-2xl font-display font-bold outline-none dark:text-white text-brand-navy placeholder:text-gray-200" placeholder="Johnathan Doe" />
                      </div>
                      <div className="space-y-2 border-b border-gray-200 dark:border-white/10 pb-4">
                        <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 italic">Email Address</label>
                        <input required type="email" className="w-full bg-transparent text-xl lg:text-2xl font-display font-bold outline-none dark:text-white text-brand-navy placeholder:text-gray-200" placeholder="j.doe@company.com" />
                      </div>
                   </div>
                   <div className="space-y-2 border-b border-gray-200 dark:border-white/10 pb-4">
                        <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 italic">Organization</label>
                        <input required type="text" className="w-full bg-transparent text-xl lg:text-2xl font-display font-bold outline-none dark:text-white text-brand-navy placeholder:text-gray-200" placeholder="Consultancy / Contractor LLC" />
                   </div>
                   <div className="space-y-2 border-b border-gray-200 dark:border-white/10 pb-4">
                        <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 italic">Project Scope</label>
                        <textarea required rows={4} className="w-full bg-transparent text-xl lg:text-2xl font-display font-bold outline-none dark:text-white text-brand-navy placeholder:text-gray-200 resize-none" placeholder="Briefly describe your requirements..." />
                   </div>
                </div>
                <button type="submit" className="w-full py-5 lg:py-6 bg-brand-green text-white font-display font-bold text-base lg:text-xl tracking-[0.2em] uppercase flex items-center justify-center space-x-4 lg:space-x-6 hover:bg-brand-green-light transition-all shadow-2xl shadow-brand-green/20 group">
                   <span>SEND DATA</span>
                   <MoveRight className="group-hover:translate-x-4 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>;
}
