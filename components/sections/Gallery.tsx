"use client";

import React, { useState } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GALLERY_IMAGES } from "@/utils/constants";

const Gallery: React.FC = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
  const prev = () => setIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);

  return (
    <section className="py-24 lg:py-40 bg-white dark:bg-brand-navy transition-colors overflow-hidden">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end mb-12 gap-6">
          <div>
            <h2 className="text-brand-green text-[10px] font-bold tracking-[0.4em] uppercase mb-4 italic">
              — OUR PORTFOLIO
            </h2>
            <h3 className="text-4xl lg:text-7xl font-display font-black text-brand-navy dark:text-white tracking-tighter leading-none">
              FACILITY <br /> <span className="text-gray-400">VITALS.</span>
            </h3>
          </div>
          <div className="flex space-x-4">
            <button
              onClick={prev}
              className="w-12 h-12 lg:w-16 lg:h-16 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-400 hover:bg-brand-green hover:text-white hover:border-brand-green transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 lg:w-16 lg:h-16 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-400 hover:bg-brand-green hover:text-white hover:border-brand-green transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="relative h-[400px] lg:h-[600px] group">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img
                src={GALLERY_IMAGES[index].url}
                className="w-full h-full object-cover rounded-sm  group-hover:-0 transition-all duration-1000"
                alt={GALLERY_IMAGES[index].title}
              />
              <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-transparent transition-all" />
              <div className="absolute bottom-10 left-10 z-10">
                <p className="text-brand-green text-[10px] font-black uppercase tracking-[0.4em] mb-2 italic">
                  Project Insight
                </p>
                <h4 className="text-white text-3xl lg:text-5xl font-display font-bold tracking-tighter">
                  {GALLERY_IMAGES[index].title}
                </h4>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Thumbnails (Mobile Friendly) */}
        <div className="flex mt-8 space-x-4 overflow-x-auto pb-4 scrollbar-hide">
          {GALLERY_IMAGES.map((img, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`flex-shrink-0 w-24 h-16 lg:w-40 lg:h-24 rounded-sm overflow-hidden border-2 transition-all ${
                index === i ? "border-brand-green scale-105" : "border-transparent opacity-50"
              }`}
            >
              <img src={img.url} className="w-full h-full object-cover" alt="" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
