"use client";
import React from "react";
import { motion } from "framer-motion";

import { Download, ArrowUpRight, ShieldCheck, Box } from "lucide-react";
import { DRAINAGE_PRODUCTS, TECHNICAL_SPECS } from "@/utils/constants";

export default function Page() {
  return (
    <div className="pt-32 pb-20 overflow-hidden bg-white dark:bg-brand-navy">
      {/* Hero Section */}
      <section className="container mx-auto px-6 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl"
        >
          <h2 className="text-brand-green font-display font-bold text-lg uppercase tracking-[0.4em] mb-8 italic">
            — OUR INVENTORY
          </h2>
          <h1 className="text-6xl md:text-[10vw] font-display font-black leading-[0.8] tracking-tighter mb-12 text-brand-navy dark:text-white">
            ENGINEERED <br /> <span className="text-gray-300">COMPONENTS.</span>
          </h1>
          <p className="text-2xl text-gray-500 dark:text-gray-400 max-w-2xl font-light leading-relaxed">
            High-performance drainage and structural accessories manufactured to exceed international load-bearing and
            durability benchmarks.
          </p>
        </motion.div>
      </section>

      {/* Main Product Showcase */}
      <section className="container mx-auto px-6 mb-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {DRAINAGE_PRODUCTS.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group relative bg-gray-100 dark:bg-brand-deep overflow-hidden aspect-square flex flex-col justify-end"
            >
              <img
                src={product.image}
                alt={product.title}
                className="absolute inset-0 w-full h-full object-cover  group-hover:-0 group-hover:scale-110 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-brand-navy/40 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 p-12 bg-gradient-to-t from-brand-navy/80 to-transparent">
                <h3 className="text-4xl font-display font-bold text-white mb-4 tracking-tighter">{product.title}</h3>
                <p className="text-gray-300 text-lg font-light mb-8 max-w-md opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  {product.desc}
                </p>
                <div className="flex items-center space-x-6">
                  <button className="flex items-center space-x-2 text-brand-green font-display font-bold text-sm tracking-widest group/btn">
                    <span>TECHNICAL DATA</span>
                    <ArrowUpRight
                      size={18}
                      className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform"
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
          {/* Catalog Placeholder Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-brand-green p-12 flex flex-col justify-center items-center text-center text-white space-y-8"
          >
            <Download size={64} strokeWidth={1} className="mb-4" />
            <h3 className="text-5xl font-display font-black tracking-tighter italic">FULL CATALOG</h3>
            <p className="max-w-xs text-lg opacity-80 font-light">
              Access 200+ variations of floor drains, cleanouts, and scupper systems.
            </p>
            <button className="px-10 py-4 border-2 border-white font-display font-bold text-sm tracking-widest hover:bg-white hover:text-brand-green transition-all">
              DOWNLOAD PDF (42MB)
            </button>
          </motion.div>
        </div>
      </section>

      {/* Technical Ticker / Specs */}
      <section className="bg-brand-navy py-40 border-t border-white/5">
        <div className="container mx-auto px-6 mb-20">
          <h2 className="text-brand-green font-display font-bold text-sm tracking-[0.4em] uppercase mb-8 italic">
            — MATERIAL SPECIFICATIONS
          </h2>
          <h3 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tighter">
            SURGICAL PRECISION.
          </h3>
        </div>

        <div className="ticker-container bg-white/5 py-10 mb-20">
          <div className="ticker-content flex space-x-20 items-center">
            {TECHNICAL_SPECS.map((spec, i) => (
              <span
                key={i}
                className="text-white font-display font-black text-6xl opacity-10 whitespace-nowrap uppercase italic tracking-tighter"
              >
                {spec} • {spec} • {spec}
              </span>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            {
              title: "ASTM A36",
              icon: <ShieldCheck />,
              desc: "Standard specification for carbon structural steel in construction.",
            },
            {
              title: "SS 304/316",
              icon: <Box />,
              desc: "High-grade stainless steel for maximum corrosion resistance.",
            },
            {
              title: "Load Class F900",
              icon: <Box />,
              desc: "Certified for airport runways and high-intensity industrial loads.",
            },
            {
              title: "Epoxy Coated",
              icon: <ShieldCheck />,
              desc: "Advanced protective coatings for extreme chemical environments.",
            },
          ].map((item, i) => (
            <div key={i} className="space-y-6 group">
              <div className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-all duration-500">
                {item.icon}
              </div>
              <h4 className="text-2xl font-display font-bold text-white tracking-tighter uppercase italic">
                {item.title}
              </h4>
              <p className="text-gray-500 font-light leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
