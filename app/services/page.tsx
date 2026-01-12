"use client";
import { PROCESS_STEPS, STEEL_SERVICES } from "@/utils/constants";
import { motion } from "framer-motion";

import { MoveRight, ArrowUpRight, Hammer, Layers, ShieldCheck } from "lucide-react";

export default function Page() {
  return (
    <div className="pt-32 pb-20 bg-white dark:bg-brand-navy transition-colors">
      {/* Intro Section */}
      <section className="container mx-auto px-6 mb-40">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="max-w-5xl"
        >
          <h2 className="text-brand-green font-display font-bold text-lg uppercase tracking-[0.4em] mb-8 italic">
            — FABRICATION & ASSEMBLY
          </h2>
          <h1 className="text-7xl md:text-[12vw] font-display font-black leading-[0.8] tracking-tighter mb-12 text-brand-navy dark:text-white">
            CUSTOM <br /> <span className="text-gray-300">SYSTEMS.</span>
          </h1>
          <p className="text-2xl text-gray-500 dark:text-gray-400 font-light leading-relaxed max-w-2xl">
            From the initial load-bearing analysis to the final metallurgical audit, we provide end-to-end fabrication
            services that redefine regional industrial standards.
          </p>
        </motion.div>
      </section>

      {/* Deep Dive Services */}
      <section className="space-y-0 border-t border-gray-100 dark:border-white/5">
        {STEEL_SERVICES.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="group grid grid-cols-1 lg:grid-cols-2 min-h-[70vh] items-stretch border-b border-gray-100 dark:border-white/5"
          >
            <div
              className={`flex flex-col justify-center p-12 lg:p-24 ${
                i % 2 === 1
                  ? "lg:order-2 lg:border-l border-gray-100 dark:border-white/5"
                  : "lg:border-r border-gray-100 dark:border-white/5"
              }`}
            >
              <div className="w-20 h-2 bg-brand-green mb-12" />
              <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter mb-8 text-brand-navy dark:text-white leading-none">
                {service.title}
              </h2>
              <p className="text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-12">
                {service.desc} Our approach focuses on high-precision tolerances and specific project-based adjustments,
                ensuring seamless on-site integration.
              </p>
              <button className="flex items-center space-x-6 group/btn">
                <span className="font-display font-bold text-xl uppercase tracking-widest text-brand-navy dark:text-white group-hover/btn:text-brand-green transition-colors underline underline-offset-8 decoration-brand-green/20">
                  Analyze Specs
                </span>
                <MoveRight size={32} className="group-hover/btn:translate-x-4 transition-transform text-brand-green" />
              </button>
            </div>
            <div className={`relative overflow-hidden ${i % 2 === 1 ? "lg:order-1" : ""}`}>
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover  group-hover:-0 group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-brand-navy/10 group-hover:bg-transparent transition-all" />
            </div>
          </motion.div>
        ))}
      </section>

      {/* Process Highlight */}
      <section className="py-40 bg-gray-50 dark:bg-brand-deep transition-colors">
        <div className="container mx-auto px-6 mb-32">
          <h2 className="text-brand-green font-display font-bold text-lg uppercase tracking-[0.4em] mb-8 italic">
            — OUR METHODOLOGY
          </h2>
          <h3 className="text-6xl md:text-8xl font-display font-black text-brand-navy dark:text-white tracking-tighter leading-none">
            THE RAW <br /> <span className="text-gray-400">RITUAL.</span>
          </h3>
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-1">
          {PROCESS_STEPS.map((step, i) => (
            <div
              key={i}
              className="bg-white dark:bg-brand-navy p-16 group hover:bg-brand-green transition-all duration-500"
            >
              <span className="text-5xl font-display font-black text-gray-200 dark:text-white/10 group-hover:text-white/50 mb-12 block">
                0{i + 1}
              </span>
              <h4 className="text-3xl font-display font-bold mb-6 text-brand-navy dark:text-white group-hover:text-white tracking-tighter">
                {step.title}
              </h4>
              <p className="text-gray-500 dark:text-gray-400 group-hover:text-white/80 font-light leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
