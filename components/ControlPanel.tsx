"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

const READOUT_LINES = [
  { label: "HAZARD SCAN", value: "ACTIVE", state: "signal" as const },
  { label: "PERMIT STATUS", value: "ENFORCED", state: "signal" as const },
  { label: "DRILL CADENCE", value: "ON SCHEDULE", state: "signal" as const },
  { label: "AUDIT GAP", value: "CLOSED", state: "orange" as const },
  { label: "INCIDENT RATE", value: "↓ 41%", state: "orange" as const },
];

export default function ControlPanel() {
  // Deterministic pseudo-random node states so SSR/CSR match (no Math.random at render).
  const nodes = useMemo(() => {
    const seed = [
      1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1,
      0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1,
    ];
    return seed;
  }, []);

  return (
    <div className="relative w-full max-w-md rounded-2xl glass-panel p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-navy-line pb-4 mb-4">
        <span className="text-readout text-xs text-slate">SITE-04 // CONTROL READOUT</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-signal node-pulse" />
          <span className="text-readout text-xs text-signal">LIVE</span>
        </span>
      </div>

      <div className="grid grid-cols-8 gap-1.5 mb-5">
        {nodes.map((active, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0.2 }}
            animate={{ opacity: active ? [0.3, 1, 0.3] : 0.15 }}
            transition={
              active
                ? {
                    duration: 2 + (i % 5) * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: (i % 7) * 0.15,
                  }
                : {}
            }
            className={`h-2.5 w-2.5 rounded-sm ${
              active ? "bg-orange" : "bg-navy-line"
            }`}
          />
        ))}
      </div>

      <div className="space-y-2.5">
        {READOUT_LINES.map((line, i) => (
          <motion.div
            key={line.label}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.12, duration: 0.5 }}
            className="flex items-center justify-between text-readout text-xs"
          >
            <span className="text-slate">{line.label}</span>
            <span
              className={
                line.state === "signal" ? "text-signal" : "text-orange"
              }
            >
              {line.value}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
