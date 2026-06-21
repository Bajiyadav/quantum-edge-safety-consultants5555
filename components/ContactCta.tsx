"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GOOGLE_FORM_URL } from "@/lib/content";

export default function ContactCta() {
  return (
    <section className="relative py-24 sm:py-32 border-t border-navy-line overflow-hidden">
      <div className="absolute inset-0 -z-10 grid-texture opacity-40" />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[700px] -z-10"
        style={{
          background:
            "radial-gradient(ellipse, rgba(255,90,31,0.1) 0%, rgba(255,90,31,0) 65%)",
        }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">Start the Engagement</span>
          <h2 className="mt-5 font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
            Get a risk baseline for{" "}
            <span className="text-orange">your site,</span> not a sales call.
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-ink-dim text-base sm:text-lg leading-relaxed">
            Submit your operation&apos;s details and our engineering team will
            scope your assessment — typically within two weeks.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-signal rounded-md px-7 py-4 text-sm sm:text-base"
            >
              Request a Free Assessment
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost rounded-md px-7 py-4 text-sm sm:text-base"
            >
              Schedule an Audit
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
