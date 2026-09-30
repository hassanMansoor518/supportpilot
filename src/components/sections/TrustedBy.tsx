"use client"

import React from "react"
import { motion } from "framer-motion"
import {
  Hexagon,
  Layers,
  Zap,
  Globe,
  Shield,
  Cpu,
  Boxes
} from "lucide-react"

export function TrustedBy() {
  const brands = [
    { name: "Acme Enterprise", icon: Hexagon, color: "text-indigo-400" },
    { name: "Veloce SaaS", icon: Zap, color: "text-amber-400" },
    { name: "CloudScale HQ", icon: Layers, color: "text-sky-400" },
    { name: "Global Commerce", icon: Globe, color: "text-emerald-400" },
    { name: "Sentinel Security", icon: Shield, color: "text-violet-400" },
    { name: "Quantum Systems", icon: Cpu, color: "text-rose-400" },
    { name: "Modular Labs", icon: Boxes, color: "text-cyan-400" },
  ]

  return (
    <section className="py-12 border-y border-white/[0.04] bg-[#090c15]/60 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
          Powering 2,500,000+ autonomous support conversations for high-growth companies
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        {/* Left Gradient Mask */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-[#07090e] to-transparent z-10 pointer-events-none" />
        
        {/* Right Gradient Mask */}
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-[#07090e] to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex w-max gap-12 sm:gap-16 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, ease: "linear", repeat: Infinity }}
        >
          {[...brands, ...brands].map((b, idx) => {
            const IconComp = b.icon
            return (
              <div
                key={idx}
                className="flex items-center gap-2.5 px-4 py-2 rounded-xl text-slate-400 hover:text-white transition-colors duration-300 opacity-70 hover:opacity-100 group cursor-default"
              >
                <IconComp className={`w-5 h-5 ${b.color} group-hover:scale-110 transition-transform`} />
                <span className="text-sm font-semibold tracking-tight text-slate-300 group-hover:text-white">
                  {b.name}
                </span>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}