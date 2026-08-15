// components/help-center/Hero.tsx

import { Search, Sparkles } from "lucide-react";
import BotIllustration from "./BotIllustration";

const popularSearches = [
  "Getting Started",
  "API",
  "Authentication",
  "Billing",
  "Integrations",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-2xl sm:rounded-[32px] border border-slate-200/70 bg-gradient-to-br from-white via-slate-50 to-indigo-50 shadow-[0_30px_80px_rgba(15,23,42,0.08)]">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-44 left-16 h-72 sm:h-96 w-72 sm:w-96 rounded-full bg-indigo-500/10 blur-[100px] sm:blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-60 sm:h-80 w-60 sm:w-80 rounded-full bg-violet-500/10 blur-[100px] sm:blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(rgb(99 102 241 / 1) 1px, transparent 1px),
              linear-gradient(90deg, rgb(99 102 241 / 1) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative grid min-h-0 lg:min-h-[500px] items-center gap-8 sm:gap-10 lg:gap-14 px-4 sm:px-8 py-8 sm:py-10 lg:py-14 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px] lg:px-12 xl:px-16">
        {/* Left */}
        <div className="w-full min-w-0">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-indigo-700 shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            Help Center
          </div>

          {/* Heading */}
          <h1 className="mt-4 sm:mt-7 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight tracking-tight text-slate-900">
            Find answers{" "}
            <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 bg-clip-text text-transparent">
              instantly.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-4 sm:mt-6 max-w-xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-8 text-slate-600">
            Browse documentation, API references, tutorials, troubleshooting
            guides, and best practices to build faster with SupportPilot.
          </p>

          {/* Search */}
          <div className="mt-6 sm:mt-10 rounded-2xl border border-slate-200 bg-white/80 p-2 shadow-xl shadow-slate-200/60 backdrop-blur-xl transition-all duration-300 focus-within:border-indigo-400 focus-within:shadow-indigo-200">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
              <div className="flex flex-1 items-center px-3 sm:px-4">
                <Search className="mr-2.5 sm:mr-3 h-5 w-5 text-slate-400 flex-shrink-0" />

                <input
                  type="text"
                  placeholder="Search documentation, API, billing..."
                  className="h-11 sm:h-14 w-full bg-transparent text-sm sm:text-base text-slate-700 placeholder:text-slate-400 outline-none min-w-0"
                />
              </div>

              <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-indigo-300 w-full sm:w-auto">
                Search
              </button>
            </div>
          </div>

          {/* Popular Searches */}
          <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
            <span className="font-medium text-slate-400">Popular:</span>
            {popularSearches.map((item) => (
              <span
                key={item}
                className="cursor-pointer rounded-lg bg-white/60 px-2.5 py-1 text-slate-600 border border-slate-200/50 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="relative flex items-center justify-center mt-4 lg:mt-0 w-full">
          {/* Glow */}
          <div className="absolute h-60 sm:h-80 w-60 sm:w-80 rounded-full bg-indigo-500/10 blur-[90px]" />

          {/* Glass Card */}
          <div className="relative rounded-[24px] sm:rounded-[30px] border border-white/60 bg-white/70 p-4 sm:p-8 shadow-[0_25px_60px_rgba(15,23,42,0.12)] backdrop-blur-xl w-full max-w-[320px] sm:max-w-none flex justify-center">
            <BotIllustration />
          </div>

          {/* Floating Card */}
          <div className="absolute -bottom-4 sm:-bottom-6 left-2 sm:-left-6 lg:-left-8 rounded-xl sm:rounded-2xl border border-white/70 bg-white/90 px-3.5 sm:px-5 py-2.5 sm:py-4 shadow-xl backdrop-blur z-20">
            <p className="text-[10px] sm:text-xs font-medium uppercase tracking-widest text-slate-400">
              Articles
            </p>

            <h3 className="mt-0.5 sm:mt-1 text-xl sm:text-2xl font-bold text-slate-900">
              1,200+
            </h3>

            <p className="text-xs sm:text-sm text-slate-500">
              Developer resources
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}