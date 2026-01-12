"use client";

import React from "react";
import { Download, ArrowUpRight } from "lucide-react";

import { motion } from "framer-motion";
import { DRAINAGE_PRODUCTS } from "@/utils/constants";

const ProductsGrid: React.FC = () => {
  return (
    <section className="py-24 lg:py-40 bg-gray-50 dark:bg-brand-deep transition-colors">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-20 lg:mb-32 gap-10">
          <div className="max-w-4xl">
            <h2 className="text-brand-green font-display font-bold text-lg uppercase tracking-[0.4em] mb-6 italic">
              — SYSTEM INVENTORY
            </h2>
            <h3 className="text-4xl lg:text-7xl font-display font-black leading-[0.9] text-brand-navy dark:text-white tracking-tighter mb-8">
              ELITE DRAINAGE <br className="hidden lg:block" /> SOLUTIONS.
            </h3>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            className="flex items-center space-x-4 lg:space-x-6 text-brand-navy dark:text-white group w-full lg:w-auto justify-center lg:justify-start"
          >
            <span className="font-display font-bold text-sm lg:text-xl uppercase tracking-widest border-b-2 border-brand-green pb-2">
              Full Catalog
            </span>
            <div className="w-12 h-12 lg:w-16 lg:h-16 bg-brand-green text-white flex items-center justify-center rounded-sm">
              <Download size={20} />
            </div>
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {DRAINAGE_PRODUCTS.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden h-[400px] lg:h-[500px]"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover  group-hover:-0 group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-brand-navy/40 group-hover:bg-brand-navy/10 transition-colors" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="max-w-xl">
                  <p className="text-brand-green text-[9px] font-black uppercase tracking-[0.4em] mb-3">
                    Industrial Grade
                  </p>
                  <h4 className="text-2xl lg:text-3xl font-display font-bold text-white mb-4 leading-none tracking-tighter">
                    {product.title}
                  </h4>
                  <p className="text-gray-300 text-sm lg:text-base font-light mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    {product.desc}
                  </p>
                  <button className="flex items-center space-x-3 text-white font-display font-bold text-xs tracking-[0.2em] group/btn">
                    <span>VIEW SPECS</span>
                    <ArrowUpRight
                      size={16}
                      className="group-hover/btn:translate-x-2 group-hover/btn:-translate-y-2 transition-transform"
                    />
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

export default ProductsGrid;
