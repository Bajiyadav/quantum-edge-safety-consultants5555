"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/content";
import AnimatedCounter from "./AnimatedCounter";

export default function Stats() {
  return (
    <section className="relative border-y border-navy-line bg-base-raised/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center sm:text-left"
            >
              <div className="font-display text-4xl sm:text-5xl font-semibold text-ink">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-2 h-px w-10 stat-rule mx-auto sm:mx-0" />
              <div className="mt-3 text-readout text-xs sm:text-sm text-slate uppercase tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
