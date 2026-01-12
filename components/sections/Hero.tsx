"use client";
import Image from "next/image";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoveRight } from "lucide-react";

import Link from "next/link";
import { HERO_SLIDES } from "@/utils/constants";

const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-brand-navy">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src={HERO_SLIDES[current].image}
              alt={HERO_SLIDES[current].title}
              fill
              priority
              className="object-cover object-center"
            />
          </div>

          <div className="absolute inset-0 bg-brand-navy/50 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="container mx-auto px-4 lg:px-12 h-full flex flex-col justify-end pb-16 lg:pb-24 relative z-10">
        <div className="max-w-7xl">
          <motion.div
            key={`tag-${current}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center space-x-3 mb-6"
          >
            <span className="px-3 py-1 bg-brand-green text-white text-[10px] lg:text-[11px] font-black uppercase tracking-[0.4em]">
              {HERO_SLIDES[current].tag}
            </span>
          </motion.div>

          <motion.h1
            key={`title-${current}`}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-[clamp(3rem,7vw,9rem)] font-display font-black leading-[0.9] tracking-tighter text-white mb-8"
          >
            {HERO_SLIDES[current].title}
          </motion.h1>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12">
            <motion.p
              key={`desc-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-sm md:text-lg lg:text-xl text-gray-300 max-w-2xl leading-relaxed font-light"
            >
              {HERO_SLIDES[current].desc}
            </motion.p>

            <motion.div
              key={`btns-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex items-center"
            >
              <Link
                href="/products"
                className="group flex items-center space-x-4 text-white hover:text-brand-green transition-all"
              >
                <span className="font-display font-bold text-sm lg:text-lg uppercase tracking-widest underline decoration-brand-green/30 underline-offset-8 group-hover:decoration-brand-green transition-all">
                  Explore Systems
                </span>
                <MoveRight size={20} className="group-hover:translate-x-3 transition-transform duration-500" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10 z-20">
        <motion.div
          key={current}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 8, ease: "linear" }}
          className="h-full bg-brand-green"
        />
      </div>

      <div className="absolute top-1/2 right-4 lg:right-12 -translate-y-1/2 flex flex-col space-y-4 z-20">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              current === i ? "bg-brand-green h-8 scale-110 shadow-lg shadow-brand-green/50" : "bg-white/30"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
