import React from "react"
import Link from "next/link"
import { Button } from "@/src/components/ui/button"
import { BotMessageSquare } from "lucide-react"

export function CTA() {
  return (
    <section className="py-12 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="relative rounded-2xl sm:rounded-3xl bg-primary overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-purple-600" />

          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>

          <div className="relative p-6 sm:p-12 md:p-16 lg:p-20 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 text-white text-center md:text-left">
            <div className="max-w-xl">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4 sm:mb-6 mx-auto md:mx-0">
                <BotMessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight mb-3 sm:mb-4">Ready to transform your customer support?</h2>
              <p className="text-white/80 text-xs sm:text-base md:text-lg">Join thousands of businesses using SupportPilot to deliver amazing support experiences.</p>
            </div>

            <div className="w-full md:w-auto shrink-0 flex flex-col gap-3 sm:gap-4 items-center md:items-start">
              <div className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
                <input type="email" placeholder="Enter your email address" className="flex-1 rounded-lg px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 w-full" />
                <Link href="/register" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white shadow-lg whitespace-nowrap text-xs sm:text-sm py-2.5 sm:py-3">Start Free Now &rarr;</Button>
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-4 text-[11px] sm:text-xs text-white/70">
                <span>No credit card required</span>
                <span className="hidden sm:inline">&middot;</span>
                <span>2 Min Setup</span>
                <span className="hidden sm:inline">&middot;</span>
                <span>7 Days Free Trial</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
