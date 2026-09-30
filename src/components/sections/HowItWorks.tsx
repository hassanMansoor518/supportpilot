"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Check, Copy, Terminal, Sparkles } from "lucide-react"

export function HowItWorks() {
  const [activeTab, setActiveTab] = useState<"HTML" | "Next.js / React" | "Vue" | "WordPress">("HTML")
  const [copied, setCopied] = useState(false)

  const codeSnippets: Record<string, { filename: string; code: string }> = {
    HTML: {
      filename: "index.html",
      code: `<!-- SupportPilot Instant Chatbot Embed -->
<script
  src="https://cdn.supportpilot.com/chatBot.js"
  data-chatbot-key="sp_live_key_99x"
  data-primary-color="#4f46e5"
  data-position="right"
  data-title="Customer Support"
  async>
</script>`
    },
    "Next.js / React": {
      filename: "app/layout.tsx",
      code: `import Script from "next/script";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src="https://cdn.supportpilot.com/chatBot.js"
          data-chatbot-key="sp_live_key_99x"
          data-primary-color="#4f46e5"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}`
    },
    Vue: {
      filename: "index.html",
      code: `<!-- In your Vue public/index.html or App.vue mounted hook -->
<script
  src="https://cdn.supportpilot.com/chatBot.js"
  data-chatbot-key="sp_live_key_99x"
  data-position="right"
  defer>
</script>`
    },
    WordPress: {
      filename: "functions.php / Header Footer Code Manager",
      code: `<!-- Paste in Theme Header / Footer Scripts -->
<script
  src="https://cdn.supportpilot.com/chatBot.js"
  data-chatbot-key="sp_live_key_99x"
  data-title="Support Pilot"
  data-primary-color="#4f46e5">
</script>`
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab].code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const steps = [
    {
      step: "01",
      title: "Add Business Knowledge",
      desc: "Provide your website URL or upload support PDFs. SupportPilot's parser structures your data for instant AI context.",
      pill: "Under 60s"
    },
    {
      step: "02",
      title: "Test & Refine in Sandbox",
      desc: "Verify answers in the real-time Playground before publishing. Adjust tone, brand voice, and fallback rules.",
      pill: "Interactive Test"
    },
    {
      step: "03",
      title: "Embed 1 Line & Launch",
      desc: "Paste your customized script tag into any website. Your 24/7 autonomous support agent starts resolving tickets immediately.",
      pill: "1-Click Deploy"
    }
  ]

  return (
    <section id="how-it-works" className="py-20 md:py-28 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SIMPLE 3-STEP WORKFLOW</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            From Zero to Live AI Support in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Under 3 Minutes
            </span>
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto">
            No complex coding, no model fine-tuning required. Instant integration with complete enterprise reliability.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {steps.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="p-6 rounded-2xl bg-[#0b0f19] border border-white/10 hover:border-indigo-500/40 transition-all flex flex-col justify-between relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-black font-mono text-indigo-500/40 group-hover:text-indigo-400 transition-colors">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {item.pill}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Code Embed Studio Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl md:rounded-3xl bg-[#0b0f19] border border-white/10 overflow-hidden shadow-2xl"
        >
          {/* Terminal Top Bar */}
          <div className="px-4 py-3.5 bg-[#07090e] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-400 font-mono">
                <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                <span>{codeSnippets[activeTab].filename}</span>
              </div>
            </div>

            {/* Language Switcher Tabs */}
            <div className="flex items-center gap-1.5 bg-white/[0.04] p-1 rounded-xl border border-white/5">
              {(["HTML", "Next.js / React", "Vue", "WordPress"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    activeTab === tab
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-slate-200 hover:text-white transition-all active:scale-95 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-300" />
                  <span>Copy Snippet</span>
                </>
              )}
            </button>
          </div>

          {/* Code Editor Body */}
          <div className="p-5 sm:p-7 bg-[#07090e] font-mono text-xs sm:text-sm text-slate-200 overflow-x-auto leading-relaxed">
            <pre>
              <code>{codeSnippets[activeTab].code}</code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
