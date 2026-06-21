"use client";

import { motion } from "framer-motion";
import { Target, Layers, LineChart, Globe2 } from "lucide-react";
import SectionLabel from "./SectionLabel";

const REASONS = [
  {
    icon: Target,
    title: "Engineering-First, Not Checklist-First",
    description:
      "Every control we design is derived from your site's actual hazard profile and process flow — not a generic regulatory template adapted to fit.",
  },
  {
    icon: Layers,
    title: "One Program, Not Six Vendors",
    description:
      "Industrial, fire, road, health, disaster, and audit disciplines run under a single accountable engagement, with one point of contact and one performance record.",
  },
  {
    icon: LineChart,
    title: "Measured by Outcomes",
    description:
      "We track incident rate reduction, audit closure, and drill competency — not training hours logged. Our case studies report results, not attendance.",
  },
  {
    icon: Globe2,
    title: "Built for Multi-Site, Global Operations",
    description:
      "Our framework is designed to standardize safety performance across distributed sites and geographies without losing local regulatory precision.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 sm:py-32 border-t border-navy-line">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-32"
          >
            <SectionLabel index="03" label="Why Quantum Edge" />
            <h2 className="mt-5 font-display text-3xl sm:text-5xl font-semibold tracking-tight">
              Safety consulting,{" "}
              <span className="text-orange">engineered like infrastructure.</span>
            </h2>
            <p className="mt-5 text-ink-dim text-base sm:text-lg leading-relaxed max-w-md">
              Most safety vendors sell certificates. We build systems that
              hold up under an actual incident — and we stay accountable to
              the numbers after the training ends.
            </p>
          </motion.div>

          <div className="space-y-5">
            {REASONS.map((reason, i) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-5 p-6 rounded-xl glass-panel glass-panel-hover"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy border border-navy-line">
                  <reason.icon
                    className="h-5 w-5 text-orange"
                    strokeWidth={1.75}
                  />
                </span>
                <div>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-ink">
                    {reason.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-ink-dim leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
