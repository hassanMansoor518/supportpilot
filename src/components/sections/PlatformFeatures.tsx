"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  BookOpen,
  Palette,
  Share2,
  CheckCircle2,
  Globe,
  ShoppingCart,
  Layers,
  Database,
  Sliders,
  Bot,
  Sparkles,
  ArrowRight
} from "lucide-react"

export function PlatformFeatures() {
  const [activeTab, setActiveTab] = useState<"knowledge" | "customization" | "integrations">("knowledge")

  const tabs = [
    {
      id: "knowledge",
      title: "Knowledge Base Engine",
      subtitle: "Sync docs, FAQs & live websites",
      icon: BookOpen
    },
    {
      id: "customization",
      title: "Widget Studio",
      subtitle: "Match your company branding",
      icon: Palette
    },
    {
      id: "integrations",
      title: "Ecosystem Integrations",
      subtitle: "Shopify, WordPress, Webflow",
      icon: Share2
    }
  ] as const

  const integrationsList = [
    { name: "Shopify", desc: "Sync store products & order tracking", icon: ShoppingCart, color: "text-emerald-400 bg-emerald-500/10" },
    { name: "WordPress", desc: "1-Click plugin for WooCommerce & sites", icon: Globe, color: "text-sky-400 bg-sky-500/10" },
    { name: "Webflow", desc: "Native embed in Custom Code settings", icon: Layers, color: "text-indigo-400 bg-indigo-500/10" },
    { name: "Notion", desc: "Ingest internal team wiki & guidelines", icon: Database, color: "text-amber-400 bg-amber-500/10" },
  ]

  return (
    <section id="platform" className="py-20 md:py-28 bg-[#090c15]/80 border-y border-white/[0.05] relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-1/3 w-[600px] h-[300px] bg-violet-600/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-300 mb-4">
            <Sliders className="w-3.5 h-3.5" />
            <span>DEEP DIVE INTO SUPPORTPILOT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Engineered for Precision, Speed, and Scale
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto">
            Experience how SupportPilot handles context ingestion, visual branding, and multi-channel deployment in one cohesive platform.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl border transition-all duration-300 text-left cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-950/60 to-violet-950/60 border-indigo-500/50 text-white shadow-[0_0_25px_rgba(99,102,241,0.25)]"
                    : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/[0.06]"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isActive
                      ? "bg-indigo-600 text-white"
                      : "bg-white/[0.05] text-slate-400"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{tab.title}</div>
                  <div className="text-xs text-slate-400">{tab.subtitle}</div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Dynamic Tab Content Display */}
        <div className="rounded-3xl bg-[#0b0f19] border border-white/10 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {activeTab === "knowledge" && (
              <motion.div
                key="knowledge"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" /> Context-Aware RAG Engine
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Feed your AI with real documentation, not generic training
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    SupportPilot extracts high-value chunks from your website, policy documents, and FAQ catalog. The Gemini reasoning layer references your exact wording, ensuring zero misinformation.
                  </p>

                  <div className="space-y-3 pt-2">
                    {[
                      "Real-time URL crawl & auto-refresh sync",
                      "Support for PDF, DOCX, Markdown, and plain text",
                      "Strict boundary prompt rules (Never hallucinate)",
                      "Direct human-support email fallback escalation"
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl bg-[#07090e] border border-white/10 p-5 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Knowledge Ingestion Status
                      </span>
                      <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Active Vector Sync
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Globe className="w-4 h-4 text-indigo-400" />
                          <div>
                            <div className="text-xs font-semibold text-white">https://acme.com/help-center</div>
                            <div className="text-[10px] text-slate-500">Auto-crawled 4 hours ago • 84 articles</div>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">100% READY</span>
                      </div>

                      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <BookOpen className="w-4 h-4 text-violet-400" />
                          <div>
                            <div className="text-xs font-semibold text-white">Shipping_and_Return_Policy_2026.pdf</div>
                            <div className="text-[10px] text-slate-500">Processed 18 pages • 12,400 tokens</div>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">INDEXED</span>
                      </div>

                      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Database className="w-4 h-4 text-sky-400" />
                          <div>
                            <div className="text-xs font-semibold text-white">Custom Business Instructions</div>
                            <div className="text-[10px] text-slate-500">Tone: Friendly, Professional, Concise</div>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded">APPLIED</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "customization" && (
              <motion.div
                key="customization"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 text-violet-400 text-xs font-semibold">
                    <Palette className="w-3.5 h-3.5" /> Widget Studio
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Customize every pixel to match your unique brand identity
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Set brand primary colors, choose avatar styles, configure welcome greetings, position left or right, and enable light or dark mode styling instantly.
                  </p>

                  <div className="space-y-3 pt-2">
                    {[
                      "Dynamic color picker & custom CSS theming",
                      "Floating launcher with unread badge indicators",
                      "Full mobile responsive drawer overlay",
                      "Localized greetings & custom placeholders"
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6 flex justify-center">
                  {/* Floating Widget Preview Card */}
                  <div className="w-full max-w-sm rounded-2xl bg-[#07090e] border border-white/10 shadow-2xl overflow-hidden">
                    <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-4 text-white flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="text-xs font-bold">Acme Support Assistant</div>
                          <div className="text-[10px] text-indigo-200 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Typically replies instantly
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 space-y-3 bg-[#0b0f19] h-48">
                      <div className="p-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-slate-200">
                        Welcome to Acme! How can we assist you with your order today?
                      </div>
                      <div className="flex justify-end">
                        <div className="p-2.5 rounded-xl bg-indigo-600 text-white text-xs">
                          Where can I track my shipment?
                        </div>
                      </div>
                    </div>
                    <div className="p-3 bg-[#07090e] border-t border-white/10 flex items-center gap-2">
                      <div className="flex-1 bg-white/[0.04] border border-white/10 rounded-full px-3 py-1.5 text-xs text-slate-500">
                        Ask a question...
                      </div>
                      <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs">
                        &rarr;
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "integrations" && (
              <motion.div
                key="integrations"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 text-xs font-semibold">
                    <Share2 className="w-3.5 h-3.5" /> 1-Click Ecosystem
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Embed on any tech stack in under 60 seconds
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Connect seamlessly across all major website builders, e-commerce stores, and headless CMS frameworks.
                  </p>
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-md"
                  >
                    View All Integrations <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {integrationsList.map((item, idx) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-[#07090e] border border-white/10 hover:border-indigo-500/40 hover:bg-white/[0.02] transition-all flex flex-col justify-between"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${item.color}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="text-sm font-bold text-white">{item.name}</span>
                        </div>
                        <p className="text-xs text-slate-400">{item.desc}</p>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
