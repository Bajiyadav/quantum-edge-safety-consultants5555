"use client";

import { motion } from "framer-motion";
import { industries } from "@/lib/content";
import SectionLabel from "./SectionLabel";

export default function Industries() {
  const doubled = [...industries, ...industries];

  return (
    <section id="industries" className="relative py-24 sm:py-32 border-t border-navy-line">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel index="02" label="Operating Environments" />
          <h2 className="mt-5 font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-2xl">
            Built for sites where{" "}
            <span className="text-orange">failure isn&apos;t an option.</span>
          </h2>
        </motion.div>
      </div>

      <div className="mt-14 relative overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-base to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-base to-transparent z-10" />
        <div className="marquee-track">
          {doubled.map((industry, i) => (
            <div
              key={`${industry.name}-${i}`}
              className="flex items-center gap-4 px-6 sm:px-10"
            >
              <span className="font-display text-2xl sm:text-4xl font-medium text-slate-dim whitespace-nowrap">
                {industry.name}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-orange/50" />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 mt-16">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-px bg-navy-line rounded-xl overflow-hidden">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 5) * 0.06 }}
              className="bg-base-raised/60 px-4 py-5 text-center hover:bg-base-panel transition-colors"
            >
              <span className="text-sm sm:text-base text-ink-dim">
                {industry.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
