"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Check, Sparkles, ArrowRight, Zap } from "lucide-react"

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false)

  const plans = [
    {
      name: "Free Trial",
      tagline: "Experience the power of autonomous AI support.",
      priceMonthly: 0,
      priceAnnual: 0,
      popular: false,
      buttonText: "Start 7-Day Free Trial",
      buttonVariant: "secondary",
      features: [
        "1 Active Chatbot",
        "100 AI Messages / month",
        "Website URL Knowledge Sync",
        "Standard Embed Widget",
        "Community & Email Support"
      ]
    },
    {
      name: "Starter",
      tagline: "Perfect for early-stage startups and small stores.",
      priceMonthly: 29,
      priceAnnual: 23,
      popular: false,
      buttonText: "Get Started Free",
      buttonVariant: "secondary",
      features: [
        "3 Active Chatbots",
        "2,000 AI Messages / month",
        "PDF & Document Parser",
        "Lead Capture & Contact Export",
        "Standard Analytics & History",
        "Email Support within 24h"
      ]
    },
    {
      name: "Pro",
      tagline: "Best for scaling companies with heavy support volume.",
      priceMonthly: 79,
      priceAnnual: 63,
      popular: true,
      buttonText: "Start Pro Free Trial",
      buttonVariant: "primary",
      features: [
        "10 Active Chatbots",
        "15,000 AI Messages / month",
        "Remove SupportPilot Branding",
        "Multi-lingual (95+ Languages)",
        "Shopify & Webflow Auto-Sync",
        "Priority 24/7 Discord & Email Support",
        "Advanced Audit Logs"
      ]
    },
    {
      name: "Enterprise",
      tagline: "For high-volume brands requiring custom SLAs.",
      priceMonthly: 199,
      priceAnnual: 159,
      popular: false,
      buttonText: "Contact Sales / Enterprise",
      buttonVariant: "secondary",
      features: [
        "Unlimited Chatbots",
        "50,000+ AI Messages / month",
        "Custom Fine-Tuning & System Prompts",
        "Dedicated Account Representative",
        "99.99% Uptime SLA",
        "Custom Webhook Ingestion API"
      ]
    }
  ]

  return (
    <section id="pricing" className="py-20 md:py-28 bg-[#090c15]/60 border-t border-white/[0.05] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/10 blur-[170px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>TRANSPARENT, PREDICTABLE PRICING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Choose the Perfect Plan for Your Team
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto mb-8">
            All plans include full access to the Google Gemini AI inference engine and 7 days risk-free trial.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1.5 rounded-full bg-[#0b0f19] border border-white/10 shadow-lg">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                !isAnnual
                  ? "bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                isAnnual
                  ? "bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Annual Billing
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {plans.map((plan, idx) => {
            const price = isAnnual ? plan.priceAnnual : plan.priceMonthly
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative ${
                  plan.popular
                    ? "bg-[#0d1224] border-2 border-indigo-500 shadow-[0_0_40px_rgba(99,102,241,0.3)] ring-1 ring-indigo-400/50"
                    : "bg-[#0b0f19] border border-white/10 hover:border-white/20"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-[11px] font-bold tracking-wider uppercase shadow-md flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Most Popular
                  </div>
                )}

                <div>
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                    <p className="text-xs text-slate-400 h-10 leading-relaxed">{plan.tagline}</p>
                  </div>

                  {/* Price */}
                  <div className="mb-6 pb-6 border-b border-white/[0.08]">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold text-white tracking-tight">
                        ${price}
                      </span>
                      <span className="text-xs text-slate-400">/ month</span>
                    </div>
                    {isAnnual && price > 0 && (
                      <div className="text-[11px] text-emerald-400 mt-1 font-medium">
                        Billed annually (${price * 12}/yr)
                      </div>
                    )}
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/register"
                  className={`w-full py-3 rounded-xl font-semibold text-xs sm:text-sm text-center transition-all flex items-center justify-center gap-2 group ${
                    plan.popular
                      ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                      : "bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/10"
                  }`}
                >
                  {plan.buttonText}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
