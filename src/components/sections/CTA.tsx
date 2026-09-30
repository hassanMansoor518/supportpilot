"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { Bot, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react"

export function CTA() {
  const router = useRouter()
  const [email, setEmail] = useState("")

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      router.push(`/register?email=${encodeURIComponent(email)}`)
    } else {
      router.push("/register")
    }
  }

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-indigo-900/60 via-[#0d1326] to-[#07090e] border border-indigo-500/30 p-8 sm:p-14 lg:p-20 shadow-[0_0_80px_rgba(99,102,241,0.2)] overflow-hidden">
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/20 blur-[130px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center mx-auto mb-6 shadow-inner">
              <Bot className="w-7 h-7 text-indigo-400" />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
              Ready to Deflect 89% of Support Tickets Today?
            </h2>
            <p className="text-base sm:text-lg text-slate-300 mb-8 max-w-xl mx-auto leading-relaxed">
              Join thousands of forward-thinking teams delivering instantaneous, 24/7 AI-powered support.
            </p>

            {/* Email Quick-Start Form */}
            <form
              onSubmit={handleStart}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email..."
                className="flex-1 px-4 py-3.5 rounded-xl bg-[#07090e]/80 border border-white/20 text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm shadow-inner"
              />
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-[0_0_25px_rgba(99,102,241,0.5)] transition-all flex items-center justify-center gap-2 shrink-0 group cursor-pointer"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            {/* Badges */}
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>7-Day Free Trial</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>No Credit Card Required</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-indigo-400" />
                <span>Instant Setup</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
