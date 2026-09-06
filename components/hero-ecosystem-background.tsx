"use client"

import { motion, useReducedMotion } from "motion/react"

const nodes = [
  { left: "12%", top: "28%", color: "#047857", size: "h-28 w-28", delay: 0 },
  { left: "48%", top: "12%", color: "#e63946", size: "h-24 w-24", delay: 0.4 },
  { left: "78%", top: "34%", color: "#3f9eb0", size: "h-32 w-32", delay: 0.8 },
]

export function HeroEcosystemBackground() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(100,116,139,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.14) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "linear-gradient(to bottom, black 0%, black 72%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 72%, transparent 100%)",
        }}
      />

      {nodes.map((node) => (
        <motion.div
          key={`${node.left}-${node.top}`}
          className={`absolute rounded-full blur-3xl ${node.size}`}
          style={{ left: node.left, top: node.top, backgroundColor: node.color, opacity: 0.13 }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, 18, -8, 0],
                  y: [0, -12, 10, 0],
                  scale: [1, 1.08, 0.98, 1],
                }
          }
          transition={{
            duration: 12,
            delay: node.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <svg className="absolute inset-0 h-full w-full opacity-45" viewBox="0 0 1440 760" fill="none" preserveAspectRatio="none">
        <path d="M120 470 C320 340 450 520 650 390 S1010 250 1240 350" stroke="#047857" strokeOpacity="0.22" strokeWidth="1.2" />
        <path d="M180 230 C360 170 520 220 720 220 S1080 170 1320 250" stroke="#e63946" strokeOpacity="0.18" strokeWidth="1.2" />
        <path d="M220 620 C460 540 620 600 820 510 S1110 470 1330 560" stroke="#3f9eb0" strokeOpacity="0.2" strokeWidth="1.2" />
      </svg>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_28%,transparent_0%,rgba(248,250,252,0.36)_42%,rgba(248,250,252,0.94)_100%)]" />
    </div>
  )
}
