"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { GOOGLE_FORM_URL } from "@/lib/content";
import ControlPanel from "./ControlPanel";

const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  size: 2 + (i % 3),
  delay: (i % 10) * 0.4,
  duration: 14 + (i % 6) * 2,
}));

export default function Hero() {
  return (
    <section className="relative min-h-[100vh] flex items-center pt-28 pb-20 overflow-hidden">
      {/* Animated gradient backdrop */}
      <div className="absolute inset-0 -z-20">
        <motion.div
          className="absolute -top-40 left-1/4 h-[560px] w-[560px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(17,32,58,0.9) 0%, rgba(17,32,58,0) 70%)",
          }}
          animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-20 right-0 h-[480px] w-[480px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,90,31,0.12) 0%, rgba(255,90,31,0) 70%)",
          }}
          animate={{ x: [0, -50, 0], y: [0, 30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Grid texture + vignette */}
      <div className="absolute inset-0 -z-10 grid-texture opacity-60" />
      <div className="noise-vignette -z-10" />

      {/* Floating particles */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-orange/40"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -28, 0],
              opacity: [0.15, 0.6, 0.15],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl w-full px-5 sm:px-8 grid lg:grid-cols-[1.15fr_0.85fr] gap-14 lg:gap-10 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-navy-line bg-base-raised/60 px-4 py-1.5 mb-7"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-signal node-pulse" />
            <span className="text-readout text-xs text-ink-dim">
              GLOBAL EHS ENGINEERING & RISK ADVISORY
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-[2.6rem] sm:text-6xl lg:text-[4.2rem] leading-[1.05] tracking-tight font-semibold"
          >
            <span className="gradient-text">Engineering Safety.</span>
            <br />
            <span className="text-ink">Protecting People.</span>
            <br />
            <span className="text-ink">Transforming Industries.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-7 max-w-xl text-base sm:text-lg text-ink-dim leading-relaxed"
          >
            Quantum Edge Safety Consultants designs and operates safety
            management systems for industrial, infrastructure, and energy
            operations across the globe — built on engineering rigor, not
            generic checklists.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-signal rounded-md px-6 py-3.5 text-sm sm:text-base"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="btn-ghost rounded-md px-6 py-3.5 text-sm sm:text-base"
            >
              Explore Services
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-12 flex items-center gap-6 text-readout text-xs text-slate"
          >
            <span>ISO 45001 ALIGNED</span>
            <span className="h-3 w-px bg-navy-line" />
            <span>15+ YEARS OPERATING</span>
            <span className="h-3 w-px bg-navy-line hidden sm:inline" />
            <span className="hidden sm:inline">10 INDUSTRY VERTICALS</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center lg:justify-end"
        >
          <ControlPanel />
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate"
      >
        <ChevronDown className="h-5 w-5" />
      </motion.div>
    </section>
  );
}
