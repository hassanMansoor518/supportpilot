"use client"

import React from "react"
import { motion } from "framer-motion"
import { Star, CheckCircle2, Sparkles } from "lucide-react"
import Image from "next/image"

export function Testimonials() {
  const testimonials = [
    {
      name: "Marcus Vance",
      role: "VP of Customer Experience",
      company: "Apex Global Commerce",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      content:
        "SupportPilot deflected 86% of our repetitive tier-1 shipping and return inquiries during Black Friday. Our human agents could finally focus on complex VIP accounts without drowning in queue backlogs.",
      rating: 5
    },
    {
      name: "Elena Rostova",
      role: "Head of Operations",
      company: "CloudVibe Software",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
      content:
        "The zero-hallucination accuracy was what sold us. Our previous bot made up answers about refund windows. SupportPilot strictly pulls from our knowledge base and seamlessly provides exact documentation links.",
      rating: 5
    },
    {
      name: "David Chen",
      role: "Founder & CEO",
      company: "NextGen Logistics",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      content:
        "We embedded the widget on our website in 3 minutes flat. Our resolution speed dropped from 4 hours to literally 400 milliseconds. It is by far the highest-ROI software we onboarded this year.",
      rating: 5
    }
  ]

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LOVED BY CUSTOMER SUPPORT TEAMS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Trusted by 2,000+ Teams Worldwide
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto">
            See how modern organizations are redefining their customer support experience with SupportPilot.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="p-6 sm:p-8 rounded-2xl md:rounded-3xl bg-[#0b0f19] border border-white/10 hover:border-indigo-500/40 hover:bg-[#0c1222] transition-all flex flex-col justify-between shadow-xl relative group"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-5">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic mb-8">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center gap-3.5">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={44}
                  height={44}
                  unoptimized
                  className="w-11 h-11 rounded-full object-cover border border-indigo-500/30 ring-2 ring-indigo-500/10"
                />
                <div>
                  <div className="text-sm font-bold text-white flex items-center gap-1.5">
                    {t.name}
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                  </div>
                  <div className="text-xs text-slate-400">
                    {t.role} • <span className="text-indigo-300">{t.company}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
