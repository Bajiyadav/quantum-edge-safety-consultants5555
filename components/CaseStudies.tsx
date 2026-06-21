"use client";

import { motion } from "framer-motion";
import { caseStudies } from "@/lib/content";
import SectionLabel from "./SectionLabel";

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="relative py-24 sm:py-32 border-t border-navy-line"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel index="05" label="Field Results" />
          <h2 className="mt-5 font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-2xl">
            Outcomes from the field, not the brochure.
          </h2>
        </motion.div>

        <div className="mt-14 space-y-5">
          {caseStudies.map((study, i) => (
            <motion.div
              key={study.client}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
              className="grid lg:grid-cols-[0.8fr_1.6fr_0.7fr] gap-6 lg:gap-8 rounded-xl glass-panel glass-panel-hover p-7 sm:p-9"
            >
              <div>
                <span className="eyebrow">{study.industry}</span>
                <h3 className="mt-3 font-display text-lg sm:text-xl font-semibold text-ink leading-snug">
                  {study.client}
                </h3>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-readout text-xs text-slate mb-1.5">
                    CHALLENGE
                  </div>
                  <p className="text-sm sm:text-base text-ink-dim leading-relaxed">
                    {study.challenge}
                  </p>
                </div>
                <div>
                  <div className="text-readout text-xs text-slate mb-1.5">
                    OUTCOME
                  </div>
                  <p className="text-sm sm:text-base text-ink-dim leading-relaxed">
                    {study.outcome}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start lg:items-end justify-center border-t lg:border-t-0 lg:border-l border-navy-line pt-5 lg:pt-0 lg:pl-8">
                <div className="font-display text-4xl sm:text-5xl font-semibold text-orange">
                  {study.metric}
                </div>
                <div className="mt-2 text-readout text-xs text-slate text-left lg:text-right max-w-[160px]">
                  {study.metricLabel}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
