"use client";

import { motion } from "framer-motion";
import {
  HardHat,
  Flame,
  Car,
  HeartPulse,
  LifeBuoy,
  ClipboardCheck,
  ArrowUpRight,
} from "lucide-react";
import { serviceCategories, GOOGLE_FORM_URL } from "@/lib/content";
import SectionLabel from "./SectionLabel";

const ICONS = {
  industrial: HardHat,
  fire: Flame,
  road: Car,
  health: HeartPulse,
  disaster: LifeBuoy,
  audits: ClipboardCheck,
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel index="01" label="Service Architecture" />
          <h2 className="mt-5 font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-2xl">
            Six disciplines. One{" "}
            <span className="text-orange">accountable system.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-ink-dim text-base sm:text-lg leading-relaxed">
            Each engagement draws from the same engineering bench — assessed,
            documented, and audited under one program, not six disconnected
            vendors.
          </p>
        </motion.div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {serviceCategories.map((category, i) => {
            const Icon = ICONS[category.id as keyof typeof ICONS];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                whileHover={{ y: -4 }}
                className="corner-bracket glass-panel glass-panel-hover rounded-xl p-6 sm:p-7 flex flex-col"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy border border-navy-line">
                    <Icon className="h-5 w-5 text-orange" strokeWidth={1.75} />
                  </span>
                  <span className="text-readout text-xs text-slate-dim">
                    {`0${i + 1}`}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm text-ink-dim leading-relaxed">
                  {category.description}
                </p>

                <ul className="mt-5 space-y-2 flex-1">
                  {category.items.slice(0, 4).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-ink-dim"
                    >
                      <span className="mt-1.5 h-1 w-1 rounded-full bg-orange shrink-0" />
                      {item}
                    </li>
                  ))}
                  {category.items.length > 4 && (
                    <li className="text-sm text-slate pl-3">
                      +{category.items.length - 4} more
                    </li>
                  )}
                </ul>

                <a
                  href={GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-orange transition-colors group"
                >
                  Request Proposal
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
