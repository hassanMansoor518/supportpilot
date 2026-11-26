import { Navbar } from "@/src/components/sections/Navbar"
import { Hero } from "@/src/components/sections/Hero"
import { TrustedBy } from "@/src/components/sections/TrustedBy"
import { FeaturesGrid } from "@/src/components/sections/FeaturesGrid"
import { PlatformFeatures } from "@/src/components/sections/PlatformFeatures"
import { HowItWorks } from "@/src/components/sections/HowItWorks"
import { Analytics } from "@/src/components/sections/Analytics"
import { Testimonials } from "@/src/components/sections/Testimonials"
import { Pricing } from "@/src/components/sections/Pricing"
import { CTA } from "@/src/components/sections/CTA"
import { Footer } from "@/src/components/sections/Footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#07090e] text-[#f1f5f9] font-sans selection:bg-indigo-500/30 selection:text-indigo-200 overflow-x-clip relative w-full max-w-full">
      {/* Background ambient light effects */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden max-w-full">
        <div className="absolute -top-[250px] left-1/2 -translate-x-1/2 w-[1000px] max-w-[100vw] h-[600px] bg-gradient-to-b from-indigo-600/20 via-purple-600/10 to-transparent blur-[140px] rounded-full" />
        <div className="absolute top-[35%] -left-[200px] w-[500px] max-w-[100vw] h-[500px] bg-blue-600/10 blur-[150px] rounded-full" />
        <div className="absolute top-[65%] -right-[200px] w-[600px] max-w-[100vw] h-[600px] bg-indigo-600/10 blur-[160px] rounded-full" />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.035]"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 flex flex-col min-h-screen w-full max-w-full overflow-x-clip">
        <Navbar />
        <main className="flex-1 w-full max-w-full overflow-x-clip">
          <Hero />
          <TrustedBy />
          <FeaturesGrid />
          <PlatformFeatures />
          <HowItWorks />
          <Analytics />
          <Testimonials />
          <Pricing />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  )
}
