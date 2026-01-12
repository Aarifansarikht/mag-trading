"use client";

import React from "react";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { STEEL_SERVICES } from "@/utils/constants";

const ServicesGrid: React.FC = () => {
  return (
    <section className="py-24 lg:py-40 bg-white dark:bg-brand-navy transition-colors">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="mb-20 lg:mb-32">
          <h2 className="text-brand-green font-display font-bold text-lg uppercase tracking-[0.4em] mb-6 italic">
            — FABRICATION
          </h2>
          <h3 className="text-4xl lg:text-7xl font-display font-black leading-[0.9] text-brand-navy dark:text-white tracking-tighter">
            INDUSTRIAL <br /> <span className="text-gray-300">SPECIALIZATION.</span>
          </h3>
        </div>

        <div className="space-y-24 lg:space-y-40">
          {STEEL_SERVICES.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-24 ${
                i % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="flex-1 w-full overflow-hidden aspect-[16/10] lg:aspect-[4/3] relative group">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover  group-hover:-0 group-hover:scale-105 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-brand-green/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex-1 space-y-6 lg:space-y-10 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start space-x-4">
                  <div className="w-12 lg:w-16 h-1 bg-brand-green" />
                  <span className="text-brand-green font-black uppercase text-[9px] lg:text-xs tracking-widest">
                    Advanced Capability
                  </span>
                </div>
                <h4 className="text-3xl lg:text-6xl font-display font-bold tracking-tighter dark:text-white text-brand-navy leading-none">
                  {service.title}
                </h4>
                <p className="text-base lg:text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-light">
                  {service.desc} Specialized structural systems designed for extreme industrial durability and
                  performance benchmarks.
                </p>
                <div className="flex justify-center lg:justify-start">
                  <button className="flex items-center space-x-4 lg:space-x-6 group">
                    <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center group-hover:bg-brand-green group-hover:border-brand-green transition-all duration-500">
                      <ArrowUpRight
                        className="dark:text-white text-brand-navy group-hover:text-white transition-colors"
                        size={28}
                      />
                    </div>
                    <span className="font-display font-bold text-sm lg:text-xl uppercase tracking-widest dark:text-white text-brand-navy group-hover:text-brand-green transition-colors">
                      Project Analysis
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
