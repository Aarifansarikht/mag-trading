"use client";
import { motion } from "framer-motion";
import { MoveRight, ShieldCheck, Target, Users, Zap } from "lucide-react";

export default function Page() {
  return (
    <div className="pt-32 pb-20 bg-white dark:bg-brand-navy transition-colors">
      {/* Intro */}
      <section className="container mx-auto px-6 mb-40">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-7xl"
        >
          <h2 className="text-brand-green font-display font-bold text-lg uppercase tracking-[0.4em] mb-8 italic">
            — OUR DNA
          </h2>
          <h1 className="text-5xl md:text-[11vw] font-display font-black leading-[0.8] tracking-tighter mb-12 text-brand-navy dark:text-white">
            INDUSTRIAL <br /> <span className="text-gray-300">CULTURE.</span>
          </h1>
          <p className="text-2xl text-gray-500 dark:text-gray-400 max-w-2xl font-light leading-relaxed">
            Founded on the principles of metallurgical absoluteism and extreme regional reliability. We are more than a
            supplier—we are the regional architects of structural certainty.
          </p>
        </motion.div>
      </section>

      {/* Narrative Split */}
      <section className="border-t border-gray-100 dark:border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen items-stretch">
          <div className="relative overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000"
              className="absolute inset-0 w-full h-full object-cover  group-hover:-0 transition-all duration-1000"
              alt="Infrastructure"
            />
            <div className="absolute inset-0 bg-brand-navy/20 mix-blend-multiply" />
          </div>
          <div className="p-12 lg:p-32 flex flex-col justify-center bg-gray-50 dark:bg-brand-deep">
            <h2 className="text-5xl font-display font-bold tracking-tighter text-brand-navy dark:text-white mb-10 leading-none uppercase italic">
              A Dual-Hub <br /> Legacy.
            </h2>
            <p className="text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-8">
              The MAG (Doha) and DMAG (Dubai) alliance was established to solve a critical regional gap: the need for
              locally manufactured, high-tier industrial steel that could survive the unique saline and thermal stress
              of the Gulf.
            </p>
            <p className="text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-12">
              With 14 production lines across both territories, we mobilize massive infrastructure orders in record
              time, eliminating the volatility of international supply chains.
            </p>
            <button className="flex items-center space-x-6 group">
              <span className="font-display font-bold text-xl uppercase tracking-widest text-brand-navy dark:text-white group-hover:text-brand-green transition-colors">
                Corporate Structure
              </span>
              <MoveRight size={32} className="text-brand-green group-hover:translate-x-4 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-40">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-12">
          {[
            {
              icon: Target,
              title: "TOLERANCE",
              desc: "Operating with zero-micron deviation in metallurgical precision.",
            },
            {
              icon: ShieldCheck,
              title: "INTEGRITY",
              desc: "Structural consistency verified through non-destructive testing.",
            },
            { icon: Users, title: "ALLIANCE", desc: "Acting as an organic extension of regional construction teams." },
            { icon: Zap, title: "VELOCITY", desc: "Hyper-responsive manufacturing cycles for time-critical projects." },
          ].map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="text-brand-green border-b border-gray-100 dark:border-white/5 pb-8">
                <v.icon size={48} strokeWidth={1} />
              </div>
              <h3 className="text-4xl font-display font-bold tracking-tighter text-brand-navy dark:text-white">
                {v.title}
              </h3>
              <p className="text-lg text-gray-500 dark:text-gray-400 font-light leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Global Impact CTA */}
      <section className="py-40 bg-brand-green text-white">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-6xl md:text-[8vw] font-display font-black leading-[0.8] tracking-tighter mb-12 italic">
            THE SOURCE <br /> OF POWER.
          </h2>
          <p className="text-2xl font-light leading-relaxed mb-16 opacity-80">
            We don't just supply projects. We manufacture the certainty that allows skylines to rise and industries to
            expand without mechanical failure.
          </p>
          <button className="px-12 py-5 border-2 border-white text-white font-display font-bold text-sm tracking-[0.4em] uppercase hover:bg-white hover:text-brand-green transition-all">
            PARTNER WITH US
          </button>
        </div>
      </section>
    </div>
  );
}
