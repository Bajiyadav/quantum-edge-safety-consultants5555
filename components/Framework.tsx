"use client";

import { motion } from "framer-motion";
import { frameworkStages } from "@/lib/content";
import SectionLabel from "./SectionLabel";

export default function Framework() {
  return (
    <section
      id="framework"
      className="relative py-24 sm:py-32 border-t border-navy-line bg-base-raised/30"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel index="04" label="The Transformation Framework" />
          <h2 className="mt-5 font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-2xl">
            A sequence, not a service menu.
          </h2>
          <p className="mt-5 max-w-2xl text-ink-dim text-base sm:text-lg leading-relaxed">
            Every engagement runs through the same four stages in order. You
            can&apos;t sustain a control you never designed, and you
            can&apos;t design one without first measuring the real risk.
          </p>
        </motion.div>

        <div className="mt-16 relative">
          <div className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-navy-line" />
          <div className="grid lg:grid-cols-4 gap-8 lg:gap-6">
            {frameworkStages.map((stage, i) => (
              <motion.div
                key={stage.code}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="relative"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-navy-line bg-base z-10">
                    <span className="h-2 w-2 rounded-full bg-orange node-pulse-orange" />
                  </span>
                  <span className="text-readout text-xs text-slate">
                    STAGE {i + 1} / {frameworkStages.length}
                  </span>
                </div>
                <div className="text-readout text-sm text-orange mb-2">
                  {stage.code}
                </div>
                <h3 className="font-display text-xl font-semibold text-ink mb-3">
                  {stage.title}
                </h3>
                <p className="text-sm sm:text-base text-ink-dim leading-relaxed">
                  {stage.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
