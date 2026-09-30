"use client"

import React from "react"
import Link from "next/link"
import { Bot } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#05070a] text-slate-400 text-xs sm:text-sm pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">SupportPilot</span>
            </Link>
            <p className="text-slate-400 text-xs sm:text-sm max-w-sm leading-relaxed">
              The autonomous AI customer support platform. Index your company knowledge, customize your widget, and deliver instant 24/7 answers with zero hallucination.
            </p>
            <div className="flex items-center gap-2 pt-2 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>All Systems Operational • 99.99% Uptime</span>
            </div>
          </div>

          {/* Product Col */}
          <div className="space-y-3">
            <div className="font-bold text-xs uppercase tracking-wider text-slate-200">
              Product
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  AI Knowledge Base
                </a>
              </li>
              <li>
                <a href="#platform" className="hover:text-white transition-colors">
                  Widget Studio
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  Playground Sandbox
                </a>
              </li>
              <li>
                <a href="#analytics" className="hover:text-white transition-colors">
                  Usage & Metering
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Pricing Plans
                </a>
              </li>
            </ul>
          </div>

          {/* Integrations Col */}
          <div className="space-y-3">
            <div className="font-bold text-xs uppercase tracking-wider text-slate-200">
              Integrations
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#platform" className="hover:text-white transition-colors">
                  Shopify
                </a>
              </li>
              <li>
                <a href="#platform" className="hover:text-white transition-colors">
                  WordPress & WooCommerce
                </a>
              </li>
              <li>
                <a href="#platform" className="hover:text-white transition-colors">
                  Webflow
                </a>
              </li>
              <li>
                <a href="#platform" className="hover:text-white transition-colors">
                  React & Next.js
                </a>
              </li>
              <li>
                <a href="#platform" className="hover:text-white transition-colors">
                  Zendesk & HelpScout
                </a>
              </li>
            </ul>
          </div>

          {/* Account & Legal Col */}
          <div className="space-y-3">
            <div className="font-bold text-xs uppercase tracking-wider text-slate-200">
              Company & Legal
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition-colors">
                  Register Account
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Security & SOC2
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} SupportPilot Inc. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Engineered with precision for modern SaaS support teams.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
