"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { motion } from "framer-motion"
import {
  Bot,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Play,
  Send,
  User,
  Crown,
  Trash2,
  ExternalLink,
  ChevronDown,
  Lightbulb,
  CheckCheck,
  Bell,
  HelpCircle,
  Sun,
  CreditCard,
  LifeBuoy,
  Lock,
  LayoutDashboard
} from "lucide-react"

interface ChatMsg {
  id: string
  role: "user" | "bot"
  text: string
  time: string
  chips?: Array<{ label: string; query: string }>
}

export function Hero() {
  const router = useRouter()
  const { data: session } = useSession()
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: "msg-1",
      role: "user",
      text: "hi",
      time: "10:53 PM"
    },
    {
      id: "msg-2",
      role: "bot",
      text: "Hello! Welcome to pizzahub. How can I assist you today?",
      time: "10:53 PM",
      chips: [
        { label: "🍔 Menu", query: "Can I see the pizza and burger menu?" },
        { label: "💲 Prices", query: "What are your meal prices and deals?" },
        { label: "📍 Location", query: "Where is your nearest branch located?" },
        { label: "🕒 Opening Hours", query: "What are your opening hours today?" },
        { label: "🚚 Track Order", query: "How do I track my active delivery?" },
        { label: "👩‍💼 Contact Support", query: "I need to talk to a human agent" }
      ]
    }
  ])
  const [isTyping, setIsTyping] = useState(false)
  const [inputVal, setInputVal] = useState("")
  const [useLatestModel, setUseLatestModel] = useState(true)
  const [showSources, setShowSources] = useState(true)

  const botResponses: Record<string, string> = {
    "Can I see the pizza and burger menu?":
      "Here are our bestsellers:\n• Pepperoni Supreme Pizza - $14.99\n• Truffle Smash Burger - $11.50\n• Crispy Buffalo Wings (8pcs) - $8.99\nAll items come with our signature house dip!",
    "What are your meal prices and deals?":
      "Today's Special Deals:\n• Family Combo: 2 Large Pizzas + 4 Drinks for $27.99\n• Lunch Feast: 1 Burger + Fries + Soda for $12.99\nUse code 'PILOT10' for an extra 10% off online orders!",
    "Where is your nearest branch located?":
      "Our main flagship store is at 742 Evergreen Terrace, Downtown. We also offer 30-minute delivery across a 15-mile radius!",
    "What are your opening hours today?":
      "We are open today from 11:00 AM to 11:30 PM. Delivery orders are accepted until 11:00 PM.",
    "How do I track my active delivery?":
      "You can track your real-time delivery by entering your 6-digit Order ID in our app tracker or via the SMS tracking link sent to your phone.",
    "I need to talk to a human agent":
      "Connecting you with our support team! You can also reach our live manager directly at support@pizzahub.com or call (555) 019-2834."
  }

  const handleSend = (queryText: string) => {
    if (!queryText.trim() || isTyping) return
    const now = "10:54 PM"

    setMessages((prev) => [
      ...prev,
      { id: `user-${prev.length + 1}`, role: "user", text: queryText, time: now }
    ])
    setIsTyping(true)

    setTimeout(() => {
      const response =
        botResponses[queryText] ||
        `Based on pizzahub verified docs: "${queryText}". We offer fast delivery, fresh artisanal ingredients, and 24/7 automated support.`

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${prev.length + 1}`,
          role: "bot",
          text: response,
          time: "10:54 PM",
          chips: [
            { label: "🍔 Menu", query: "Can I see the pizza and burger menu?" },
            { label: "💲 Prices", query: "What are your meal prices and deals?" },
            { label: "🚚 Track Order", query: "How do I track my active delivery?" }
          ]
        }
      ])
      setIsTyping(false)
    }, 700)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputVal.trim()) {
      handleSend(inputVal.trim())
      setInputVal("")
    } else {
      router.push(session ? "/dashboard" : "/login")
    }
  }

  const handleClearChat = () => {
    setMessages([
      {
        id: "msg-reset",
        role: "bot",
        text: "Hello! Welcome to pizzahub. How can I assist you today?",
        time: "10:53 PM",
        chips: [
          { label: "🍔 Menu", query: "Can I see the pizza and burger menu?" },
          { label: "💲 Prices", query: "What are your meal prices and deals?" },
          { label: "📍 Location", query: "Where is your nearest branch located?" },
          { label: "🕒 Opening Hours", query: "What are your opening hours today?" }
        ]
      }
    ])
  }

  return (
    <section className="relative overflow-hidden w-full max-w-full">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[350px] bg-gradient-to-tr from-indigo-600/25 via-violet-600/20 to-purple-600/15 blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* ── SCREEN 1: Full-Height Clean Hero Pitch (Above the Fold) ── */}
      <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-28 sm:pt-36 lg:pt-40 pb-10 sm:pb-16">
        <div className="text-center max-w-3xl mx-auto my-auto w-full">
          {/* Badge Pill */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[11px] sm:text-xs font-semibold text-indigo-300 mb-6 shadow-[0_0_15px_rgba(99,102,241,0.15)] max-w-full"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0 animate-pulse" />
            <span className="truncate">SupportPilot 2.0 Live</span>
            <span className="w-1 h-1 rounded-full bg-indigo-400 shrink-0" />
            <span className="text-slate-300 font-medium truncate">Powered by Gemini</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] mb-6 max-w-full break-words"
          >
            AI Customer Support that{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-300 to-purple-400">
              Knows Your Whole Business
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto px-2 sm:px-0"
          >
            Test, train, and deploy intelligent AI support agents in minutes. Deflect <strong className="text-white font-semibold">89% of support tickets</strong> with zero-hallucination accuracy and instant action chips.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 w-full max-w-md sm:max-w-none mx-auto"
          >
            {session ? (
              <Link
                href="/dashboard"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-base shadow-[0_0_25px_rgba(99,102,241,0.4)] hover:shadow-[0_0_35px_rgba(99,102,241,0.6)] transition-all flex items-center justify-center gap-2 group"
              >
                <LayoutDashboard className="w-5 h-5" />
                Go to Dashboard
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <Link
                href="/register"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-base shadow-[0_0_25px_rgba(99,102,241,0.4)] hover:shadow-[0_0_35px_rgba(99,102,241,0.6)] transition-all flex items-center justify-center gap-2 group"
              >
                Start 7-Day Free Trial
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            )}

            <a
              href="#playground-preview"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 hover:text-white font-medium text-base transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 text-indigo-400 fill-indigo-400" />
              Test Sandbox Below
            </a>
          </motion.div>

          {/* Value Checklist */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-400 mb-8"
          >
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>1-line embed snippet</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Cancel anytime</span>
            </div>
          </motion.div>

          {/* Scroll Down Prompt Indicator */}
          <motion.a
            href="#playground-preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer pt-2"
          >
            <span>Scroll down to test interactive playground</span>
            <ChevronDown className="w-4 h-4 text-indigo-400" />
          </motion.a>
        </div>
      </div>

      {/* ── SCREEN 2: Test Playground Mockup (Revealed on Scroll) ── */}
      <div id="playground-preview" className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-16 sm:pb-24 md:pb-28 relative z-10 pt-4 sm:pt-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="relative rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white text-slate-900 shadow-[0_30px_90px_rgba(0,0,0,0.55)] overflow-hidden w-full"
        >
          {/* Browser / OS Mockup Window Bar */}
          <div className="h-10 px-3 sm:px-4 bg-slate-100/90 border-b border-slate-200 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
            </div>
            <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-md bg-white border border-slate-200 text-[10px] sm:text-[11px] text-slate-500 font-mono shadow-2xs max-w-[200px] sm:max-w-sm truncate">
              <Lock className="w-3 h-3 text-emerald-500 shrink-0" />
              <span className="truncate">https://supportpilot.io/dashboard/test-playground</span>
            </div>
            <div className="text-[11px] font-semibold text-indigo-600 hidden sm:block shrink-0">
              Interactive Hero Sandbox
            </div>
          </div>

          {/* Top Dashboard Header Bar */}
          <div className="h-14 sm:h-16 px-3 sm:px-6 bg-white border-b border-slate-100 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 font-medium truncate">
              <Link href={session ? "/dashboard" : "/login"} className="text-slate-500 hover:text-slate-800 transition-colors hidden sm:inline">
                Dashboard
              </Link>
              <span className="text-slate-300 hidden sm:inline">&rsaquo;</span>
              <span className="text-slate-900 font-semibold flex items-center gap-1.5 sm:gap-2 truncate">
                <span className="truncate">Test Playground</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-200 shrink-0 hidden xs:inline">
                  Interactive Preview
                </span>
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-4 shrink-0">
              <Link href={session ? "/dashboard" : "/login"} className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors">
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-indigo-600 text-white text-[9px] font-bold flex items-center justify-center">
                  3
                </span>
              </Link>
              <Link href={session ? "/dashboard/help" : "/login"} className="p-2 rounded-lg text-slate-500 hover:bg-slate-50 hidden sm:block transition-colors">
                <HelpCircle className="w-4 h-4" />
              </Link>
              <Link
                href={session ? "/dashboard" : "/login"}
                className="flex items-center gap-2 pl-2 border-l border-slate-200 hover:opacity-80 transition-opacity"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-600 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                  {session?.user?.name ? session.user.name.charAt(0).toUpperCase() : "B"}
                </div>
                <span className="text-xs font-semibold text-slate-800 hidden md:inline truncate max-w-[100px]">
                  {session?.user?.name || "BurgerHub"}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:inline" />
              </Link>
            </div>
          </div>

          {/* Main Workspace Body: Sidebar + Chat Area + Right Test Settings */}
          <div className="flex flex-col lg:flex-row min-h-[500px] w-full">
            {/* Left App Sidebar (Hidden on tablet/mobile) */}
            <div className="hidden lg:flex w-56 border-r border-slate-100 bg-white p-4 flex-col justify-between shrink-0 font-sans">
              <div>
                <div className="flex items-center gap-2 px-2 py-1 mb-5">
                  <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-xs">
                    <Bot className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-base text-slate-900 tracking-tight">SupportPilot</span>
                </div>

                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">
                  MANAGE
                </div>

                <div className="space-y-1">
                  {/* AI Chatbot Section */}
                  <div className="px-3 py-1.5 text-xs font-semibold text-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bot className="w-4 h-4 text-indigo-600" />
                      <span>AI Chatbot</span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </div>

                  {/* Sub-links */}
                  <div className="pl-6 pr-1 space-y-1">
                    <Link href={session ? "/dashboard/chatbot-settings" : "/login"} className="block px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                      Chatbot Settings
                    </Link>
                    <Link href={session ? "/dashboard/chatbots" : "/login"} className="block px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                      Chatbots
                    </Link>
                    <div className="px-3 py-1.5 rounded-lg text-xs font-semibold text-indigo-600 bg-indigo-50/80 flex items-center justify-between">
                      <span>Test Playground</span>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-600 text-white">
                        NEW
                      </span>
                    </div>
                    <Link href={session ? "/dashboard/integrations" : "/login"} className="block px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                      Integrate Your Bot
                    </Link>
                  </div>

                  <div className="pt-2">
                    <Link href={session ? "/dashboard/billing/overview" : "/login"} className="px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition-colors">
                      <CreditCard className="w-4 h-4 text-slate-500" />
                      <span>Billing</span>
                    </Link>
                    <Link href={session ? "/dashboard/help" : "/login"} className="px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition-colors">
                      <LifeBuoy className="w-4 h-4 text-slate-500" />
                      <span>Help Center</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Pro Plan Card at Bottom of Sidebar */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-50/70 via-purple-50/50 to-white border border-indigo-100/80 shadow-2xs">
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700 mb-1">
                  <Crown className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
                  <span>Pro Plan</span>
                </div>
                <div className="text-[11px] text-slate-600 mb-2">You&apos;re on pro plan</div>
                {/* Progress bar */}
                <div className="w-full h-1.5 rounded-full bg-slate-200 mb-1 overflow-hidden">
                  <div className="w-[20%] h-full bg-indigo-600 rounded-full" />
                </div>
                <div className="text-[10px] text-slate-500 font-mono mb-2">11 / 10,000 messages</div>
                <Link
                  href={session ? "/dashboard/billing/overview" : "/login"}
                  className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-colors"
                >
                  Upgrade Plan &rarr;
                </Link>
              </div>
            </div>

            {/* Middle Section: Test Playground Chat Canvas */}
            <div className="flex-1 bg-slate-50/60 p-3 sm:p-5 flex flex-col justify-between overflow-hidden min-w-0">
              <div>
                {/* Playground Title & Subheader */}
                <div className="flex items-center justify-between mb-3 gap-2">
                  <div className="min-w-0">
                    <h2 className="text-base sm:text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2 truncate">
                      <span>Test Playground</span>
                      <span className="text-[10px] font-normal text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 shrink-0 hidden sm:inline">
                        ● Live Mode
                      </span>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">
                      Validate your chatbot experience in a polished workspace before launch.
                    </p>
                  </div>
                  <Link
                    href={session ? "/dashboard/chatbot-settings" : "/login"}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-indigo-600 shadow-xs transition-all hover:scale-102 shrink-0"
                  >
                    <span>View Settings</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>

                {/* Chat Container Card */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col w-full">
                  {/* Chat Box Top Bar */}
                  <div className="px-3 sm:px-4 py-2.5 bg-white border-b border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-xs shrink-0">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 truncate">
                          <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">pizzahub</span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 shrink-0">
                            Online
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          Ask anything or tap chips to test
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleClearChat}
                      className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span className="hidden sm:inline">Clear Chat</span>
                    </button>
                  </div>

                  {/* Chat Messages Body */}
                  <div className="p-3 sm:p-4 min-h-[260px] max-h-[340px] overflow-y-auto space-y-3.5 scrollbar-hide">
                    {/* Date Separator */}
                    <div className="flex justify-center">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full">
                        TODAY
                      </span>
                    </div>

                    {messages.map((msg) => (
                      <div key={msg.id} className="space-y-1.5">
                        {msg.role === "user" ? (
                          <div className="flex flex-col items-end">
                            <div className="text-[10px] text-slate-400 mb-1">
                              You • {msg.time}
                            </div>
                            <div className="flex items-center gap-2 max-w-full">
                              <div className="px-3 sm:px-3.5 py-2 rounded-2xl rounded-tr-xs bg-indigo-600 text-white text-xs sm:text-sm font-medium shadow-xs break-words max-w-[85%] sm:max-w-[75%]">
                                {msg.text}
                              </div>
                              <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                                <User className="w-3.5 h-3.5" />
                              </div>
                            </div>
                            <div className="text-[10px] text-indigo-500 flex items-center gap-0.5 mt-0.5 mr-8">
                              <CheckCheck className="w-3 h-3" />
                              <span>Delivered</span>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col items-start max-w-full sm:max-w-[92%]">
                            <div className="text-[10px] text-slate-400 mb-1">
                              SupportPilot Bot • {msg.time}
                            </div>
                            <div className="flex items-start gap-2 max-w-full">
                              <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0 mt-0.5">
                                <Bot className="w-3.5 h-3.5" />
                              </div>
                              <div className="px-3 sm:px-3.5 py-2.5 rounded-2xl rounded-tl-xs bg-white border border-slate-200 text-slate-800 text-xs sm:text-sm shadow-2xs whitespace-pre-line leading-relaxed break-words max-w-[90%]">
                                {msg.text}
                              </div>
                            </div>

                            {/* Interactive Chips below Bot Message */}
                            {msg.chips && (
                              <div className="flex flex-wrap gap-1.5 mt-2 ml-0 sm:ml-8">
                                {msg.chips.map((chip, cIdx) => (
                                  <button
                                    key={cIdx}
                                    onClick={() => handleSend(chip.query)}
                                    disabled={isTyping}
                                    className="px-2.5 py-1 rounded-full text-[11px] font-medium text-slate-700 bg-purple-50/80 hover:bg-purple-100 border border-purple-200/80 hover:border-purple-300 transition-all cursor-pointer shadow-2xs active:scale-95 disabled:opacity-50"
                                  >
                                    {chip.label}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}

                    {isTyping && (
                      <div className="flex items-start gap-2 ml-1">
                        <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                          <Bot className="w-3.5 h-3.5" />
                        </div>
                        <div className="px-3 py-1.5 rounded-2xl rounded-tl-xs bg-white border border-slate-200 text-slate-600 text-xs flex items-center gap-1.5 shadow-2xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-bounce" />
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-bounce [animation-delay:0.2s]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-bounce [animation-delay:0.4s]" />
                          <span className="text-[10px] text-slate-400 ml-1">
                            Generating answer...
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Input Form at Bottom of Chat */}
                  <form
                    onSubmit={handleSubmit}
                    className="p-2 sm:p-3 bg-white border-t border-slate-100 flex items-center justify-between gap-2 w-full"
                  >
                    <div className="flex-1 min-w-0">
                      <input
                        type="text"
                        value={inputVal}
                        onChange={(e) => setInputVal(e.target.value)}
                        placeholder="Ask anything about your support bot..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 sm:px-3.5 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                      {/* AI RESPONSE READY BUTTON */}
                      <button
                        type="button"
                        onClick={() => {
                          if (inputVal.trim()) {
                            handleSend(inputVal.trim())
                            setInputVal("")
                          } else {
                            handleSend("Can I see the pizza and burger menu?")
                          }
                        }}
                        className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-50 to-indigo-50 hover:from-emerald-100 hover:to-indigo-100 text-slate-800 border border-emerald-200/90 text-[11px] sm:text-xs font-semibold shadow-2xs transition-all hover:scale-102 active:scale-95 cursor-pointer shrink-0"
                        title="Click to test AI instant answer"
                      >
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="hidden md:inline">AI response ready</span>
                        <span className="md:hidden">Test</span>
                        <ArrowRight className="w-3.5 h-3.5 text-indigo-600 hidden xs:inline" />
                      </button>

                      {/* Send Button */}
                      <button
                        type="submit"
                        disabled={isTyping}
                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
                        title="Send message"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* Right Panel: Test Settings & Tips (Hidden on mobile/tablet) */}
            <div className="hidden xl:flex w-64 border-l border-slate-100 bg-white p-4 flex-col justify-between shrink-0 font-sans">
              <div className="space-y-4">
                {/* Bot Selector Card */}
                <div>
                  <div className="text-xs font-bold text-slate-900 mb-1">Test Bot</div>
                  <div className="text-[10px] text-slate-400 mb-2">
                    Select your chatbot and test its responses in real-time.
                  </div>
                  <div
                    className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600 shadow-2xs">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">pizzahub</div>
                        <div className="text-[10px] text-slate-400">gemini-3.1-flash-lite</div>
                      </div>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </div>

                {/* Test Settings Form */}
                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-slate-900">Test Settings</div>

                  {/* Language */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">Language</span>
                    <div className="px-2 py-1 rounded-lg border border-slate-200 bg-white text-slate-800 text-xs font-medium flex items-center gap-1">
                      English (US) <ChevronDown className="w-3 h-3 text-slate-400" />
                    </div>
                  </div>

                  {/* Use Latest Model Toggle */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">Use Latest Model</span>
                    <button
                      type="button"
                      onClick={() => setUseLatestModel(!useLatestModel)}
                      className={`w-8 h-4.5 rounded-full transition-colors relative cursor-pointer ${useLatestModel ? "bg-indigo-600" : "bg-slate-300"
                        }`}
                    >
                      <span
                        className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-white transition-transform ${useLatestModel ? "right-0.5" : "left-0.5"
                          }`}
                      />
                    </button>
                  </div>

                  {/* Show Sources Toggle */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">Show Sources</span>
                    <button
                      type="button"
                      onClick={() => setShowSources(!showSources)}
                      className={`w-8 h-4.5 rounded-full transition-colors relative cursor-pointer ${showSources ? "bg-indigo-600" : "bg-slate-300"
                        }`}
                    >
                      <span
                        className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-white transition-transform ${showSources ? "right-0.5" : "left-0.5"
                          }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Tips Card */}
                <div className="p-3 rounded-2xl bg-indigo-50/60 border border-indigo-100">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700 mb-1">
                    <Lightbulb className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Tips</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Try different questions to see how your bot responds. Make sure your training data covers important topics.
                  </p>
                </div>
              </div>

              {/* Bottom Quick Questions Interactive Link */}
              <div className="pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleSend("What are your meal prices and deals?")}
                  className="w-full text-[11px] font-semibold text-indigo-600 hover:text-indigo-700 flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Quick Question: Deals & Prices</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
