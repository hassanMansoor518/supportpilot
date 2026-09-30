"use client"

import React from "react"
import { motion } from "framer-motion"
import {
  FileText,
  Code2,
  BrainCircuit,
  UserCheck,
  BarChart3,
  Sparkles,
  ArrowRight,
  Database,
  Globe
} from "lucide-react"

export function FeaturesGrid() {
  const bentoItems = [
    {
      colSpan: "lg:col-span-7",
      badge: "Knowledge Engine",
      badgeColor: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
      title: "Index Everything. Answer with Absolute Accuracy.",
      description:
        "Upload support PDFs, sync existing Help Center articles, or paste your website URL. SupportPilot continuously indexes your knowledge so answers are always up-to-date and 100% factual.",
      icon: Database,
      highlight: (
        <div className="mt-4 p-3.5 rounded-xl bg-[#07090e] border border-white/10 flex flex-col gap-2 font-mono text-xs">
          <div className="flex items-center justify-between text-slate-400 pb-1.5 border-b border-white/5">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Globe className="w-3.5 h-3.5 text-indigo-400" /> https://yourdomain.com/docs
            </span>
            <span className="text-emerald-400 text-[10px] font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Indexed (142 pages)
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-400">
            <span className="flex items-center gap-1.5 text-slate-300">
              <FileText className="w-3.5 h-3.5 text-indigo-400" /> Product_Manual_v2.pdf
            </span>
            <span className="text-emerald-400 text-[10px] font-semibold">2,410 chunks synced</span>
          </div>
        </div>
      )
    },
    {
      colSpan: "lg:col-span-5",
      badge: "Zero Coding",
      badgeColor: "text-violet-400 bg-violet-500/10 border-violet-500/20",
      title: "1-Minute Embed Widget",
      description:
        "Drop a single high-performance script tag onto any website (Shopify, WordPress, Webflow, Next.js). Fully customizable colors, logos, and position.",
      icon: Code2,
      highlight: (
        <div className="mt-4 p-3 rounded-xl bg-[#07090e] border border-white/10 font-mono text-[11px] text-slate-300 overflow-x-auto">
          <span className="text-violet-400">&lt;script</span>{" "}
          <span className="text-indigo-300">src=</span>
          <span className="text-emerald-300">&quot;https://cdn.supportpilot.com/chatBot.js&quot;</span>
          <br />
          &nbsp;&nbsp;<span className="text-indigo-300">data-chatbot-key=</span>
          <span className="text-amber-300">&quot;sp_live_key_99x&quot;</span>
          <span className="text-violet-400">&gt;&lt;/script&gt;</span>
        </div>
      )
    },
    {
      colSpan: "lg:col-span-4",
      badge: "Gemini AI Engine",
      badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/20",
      title: "Strict Anti-Hallucination",
      description:
        "Engineered with strict prompt containment. If the information isn't in your knowledge base, the bot gracefully redirects to your support email.",
      icon: BrainCircuit,
      highlight: null
    },
    {
      colSpan: "lg:col-span-4",
      badge: "Automated Lead Gen",
      badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      title: "Lead Capture & Qualification",
      description:
        "Collect customer emails, company names, and project requirements seamlessly within the chat conversation stream.",
      icon: UserCheck,
      highlight: null
    },
    {
      colSpan: "lg:col-span-4",
      badge: "Usage Metering",
      badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
      title: "Real-time Usage & Billing",
      description:
        "Track message volumes, quota limits, and team seats with automated invoice history and Stripe integration.",
      icon: BarChart3,
      highlight: null
    }
  ]

  return (
    <section id="features" className="py-20 md:py-28 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ENTERPRISE-GRADE CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Everything Required to Scale{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
              Support on Autopilot
            </span>
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto">
            From instant widget customization to deep knowledge base ingestion and token-efficient AI inference, SupportPilot delivers an end-to-end customer care platform.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {bentoItems.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`${item.colSpan} p-6 sm:p-8 rounded-2xl md:rounded-3xl bg-[#0b0f19]/80 border border-white/10 hover:border-indigo-500/40 hover:bg-[#0c1222] transition-all duration-300 flex flex-col justify-between group shadow-lg relative overflow-hidden`}
              >
                {/* Subtle hover gradient glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:scale-150 transition-all duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-indigo-600/15 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-600/25 transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-indigo-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  {item.highlight}
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center justify-between">
                  <span className="text-xs font-semibold text-indigo-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-indigo-400 transition-colors" />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
