"use client"

import React from "react"
import { motion } from "framer-motion"
import { MessageSquare, Users, Smile, Zap, Clock, ShieldCheck, Sparkles } from "lucide-react"

export function Analytics() {
  const metricCards = [
    {
      title: "Total Deflected Inquiries",
      value: "148,290",
      change: "+28.4%",
      subtext: "Resolved without human intervention",
      icon: MessageSquare,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
    },
    {
      title: "Qualified Leads Captured",
      value: "14,830",
      change: "+19.2%",
      subtext: "Emails & phone numbers collected in chat",
      icon: Users,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
    },
    {
      title: "Average Latency",
      value: "420 ms",
      change: "Ultra-Fast",
      subtext: "Streaming Gemini 3.1 Flash Lite inference",
      icon: Zap,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20"
    },
    {
      title: "Customer Satisfaction",
      value: "99.4%",
      change: "★★★★★",
      subtext: "Based on 45,000+ post-chat reviews",
      icon: Smile,
      color: "text-violet-400 bg-violet-500/10 border-violet-500/20"
    }
  ]

  return (
    <section id="analytics" className="py-20 md:py-28 bg-[#090c15]/60 border-y border-white/[0.05] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 right-1/3 w-[500px] h-[500px] bg-indigo-600/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Summary */}
          <div className="lg:col-span-4 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>MEASURABLE BUSINESS IMPACT</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Real-Time Metrics That Prove ROI
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Track resolution rates, conversation trends, peak customer query hours, and customer sentiment from your unified SupportPilot dashboard.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center lg:justify-start">
              <div className="flex items-center gap-2.5 text-xs font-medium text-slate-300">
                <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Zero data leakage / SOC-2 compliance ready</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-slate-300">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Full historical conversation audit logging</span>
              </div>
            </div>
          </div>

          {/* Right Metrics Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {metricCards.map((card, idx) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl bg-[#0b0f19] border border-white/10 hover:border-indigo-500/40 hover:bg-[#0c1222] transition-all flex flex-col justify-between shadow-lg"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${card.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 font-mono">
                      {card.change}
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-slate-400 mb-1">{card.title}</div>
                    <div className="text-3xl font-black text-white tracking-tight mb-2">
                      {card.value}
                    </div>
                    <div className="text-[11px] text-slate-500">{card.subtext}</div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
