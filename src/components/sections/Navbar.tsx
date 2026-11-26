"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { Bot, ArrowRight, Menu, X, Sparkles, LayoutDashboard } from "lucide-react"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { data: session } = useSession()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-[#07090e]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
        : "bg-transparent border-b border-white/[0.04]"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 p-[1px] shadow-[0_0_20px_rgba(99,102,241,0.4)] group-hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] transition-all">
            <div className="w-full h-full bg-[#0b0f19] rounded-[11px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight text-white flex items-center gap-1.5">
              SupportPilot
              <span className="text-[10px] uppercase font-semibold tracking-wider px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                AI 2.0
              </span>
            </span>
          </div>
        </Link>

        {/* Navigation Links - Desktop */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a
            href="#features"
            className="hover:text-white transition-colors duration-200 py-1"
          >
            Features
          </a>
          <a
            href="#platform"
            className="hover:text-white transition-colors duration-200 py-1"
          >
            Platform
          </a>
          <a
            href="#how-it-works"
            className="hover:text-white transition-colors duration-200 py-1"
          >
            How It Works
          </a>
          <a
            href="#analytics"
            className="hover:text-white transition-colors duration-200 py-1"
          >
            Analytics
          </a>
          <a
            href="#pricing"
            className="hover:text-white transition-colors duration-200 py-1"
          >
            Pricing
          </a>
        </nav>

        {/* Action Buttons - Desktop */}
        <div className="hidden md:flex items-center gap-4">
          {session ? (
            <Link
              href="/dashboard"
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium rounded-xl group bg-gradient-to-r from-indigo-500 to-violet-600 group-hover:from-indigo-600 group-hover:to-violet-700 text-white shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] transition-all"
            >
              <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-[#0b0f19]/40 rounded-[10px] group-hover:bg-transparent flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4 text-indigo-300" />
                Go to Dashboard
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-slate-300 hover:text-white px-3 py-2 transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium rounded-xl group bg-gradient-to-r from-indigo-500 to-violet-600 group-hover:from-indigo-600 group-hover:to-violet-700 text-white shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] transition-all"
              >
                <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-[#0b0f19]/40 rounded-[10px] group-hover:bg-transparent flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
                  Start Free Trial
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          {session ? (
            <Link
              href="/dashboard"
              className="text-xs font-semibold text-indigo-300 hover:text-white px-2.5 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20"
            >
              Dashboard
            </Link>
          ) : (
            <Link
              href="/login"
              className="text-xs font-medium text-slate-300 hover:text-white px-2.5 py-1.5"
            >
              Sign in
            </Link>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/[0.05] border border-white/10 text-slate-200 hover:text-white hover:bg-white/10 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a0d14]/98 border-b border-white/10 px-6 py-6 backdrop-blur-2xl transition-all">
          <div className="flex flex-col gap-4 text-base font-medium text-slate-300">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-white border-b border-white/[0.04]"
            >
              Features
            </a>
            <a
              href="#platform"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-white border-b border-white/[0.04]"
            >
              Platform
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-white border-b border-white/[0.04]"
            >
              How It Works
            </a>
            <a
              href="#analytics"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-white border-b border-white/[0.04]"
            >
              Analytics
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-white border-b border-white/[0.04]"
            >
              Pricing
            </a>
            <div className="pt-4 flex flex-col gap-3">
              {session ? (
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-sm shadow-[0_0_20px_rgba(99,102,241,0.3)] flex items-center justify-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Go to Dashboard &rarr;
                </Link>
              ) : (
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-sm shadow-[0_0_20px_rgba(99,102,241,0.3)]"
                >
                  Get Started Free &rarr;
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}