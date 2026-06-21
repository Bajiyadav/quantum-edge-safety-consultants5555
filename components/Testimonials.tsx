"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/content";
import SectionLabel from "./SectionLabel";

export default function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32 border-t border-navy-line bg-base-raised/30">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel index="06" label="Client Record" />
          <h2 className="mt-5 font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-2xl">
            What changes after the engagement ends.
          </h2>
        </motion.div>

        <div className="mt-14 grid lg:grid-cols-3 gap-5">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="rounded-xl glass-panel glass-panel-hover p-7 sm:p-8 flex flex-col"
            >
              <Quote className="h-6 w-6 text-orange/70" strokeWidth={1.5} />
              <p className="mt-5 text-ink-dim leading-relaxed text-sm sm:text-base flex-1">
                {testimonial.quote}
              </p>
              <div className="mt-6 pt-5 border-t border-navy-line">
                <div className="font-display text-sm font-semibold text-ink">
                  {testimonial.name}
                </div>
                <div className="mt-0.5 text-readout text-xs text-slate">
                  {testimonial.role} — {testimonial.company}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
