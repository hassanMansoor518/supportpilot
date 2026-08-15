"use client"

import React, { useState } from "react"
import { motion, AnimatePresence, type Variants } from "framer-motion"
import {
    CheckCircle2,
    Lock,
    MessageCircle,
    X,
    ChevronRight,
    ShoppingCart,
    MessageSquare,
    Globe,
    Zap,
    Layers,
    Database
} from "lucide-react"

export function PlatformFeatures() {
    const [isChatOpen, setIsChatOpen] = useState(true)

    const points = [
        "Train on your documents & websites",
        "Auto-syncs with live content updates",
        "Custom chat widget branding & theme",
        "Multi-channel support & API access"
    ]

    const faqs = [
        "How do I reset my password?",
        "Can I upgrade my subscription later?",
        "What payment methods do you accept?",
        "How does the 7-day free trial work?"
    ]

    const integrations = [
        { name: "Shopify", bg: "bg-[#95BF47]/10 text-[#95BF47]", icon: <ShoppingCart className="w-5 h-5" /> },
        { name: "WordPress", bg: "bg-[#21759B]/10 text-[#21759B]", icon: <Globe className="w-5 h-5" /> },
        { name: "Wix", bg: "bg-white/10 text-white", icon: <Zap className="w-5 h-5" /> },
        { name: "Webflow", bg: "bg-[#4353FF]/10 text-[#4353FF]", icon: <Layers className="w-5 h-5" /> },
        { name: "Zendesk", bg: "bg-[#03363D]/20 text-[#03363D]", icon: <MessageSquare className="w-5 h-5" /> },
        { name: "Notion", bg: "bg-white/10 text-white", icon: <Database className="w-5 h-5" /> }
    ]

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.1 }
        }
    }

    const leftItemVariants: Variants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
    }

    const rightItemVariants: Variants = {
        hidden: { opacity: 0, x: 20 },
        visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
    }

    return (
        <section className="py-12 sm:py-24 text-white relative overflow-hidden">
            <div className="container mx-auto px-4 lg:px-8 max-w-7xl relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-10 sm:gap-16 lg:gap-8">

                    {/* Left Column */}
                    <motion.div
                        className="w-full lg:w-[32%] space-y-6 sm:space-y-8"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerVariants}
                    >
                        <div>
                            <motion.p variants={leftItemVariants} className="text-[#A259FF] font-bold text-xs tracking-widest uppercase mb-3 sm:mb-4 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#A259FF] animate-pulse" />
                                BUILT FOR MODERN BUSINESSES
                            </motion.p>
                            <motion.h2 variants={leftItemVariants} className="text-2xl sm:text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-white">
                                A platform that grows with your business
                            </motion.h2>
                        </div>
                        <motion.div variants={containerVariants} className="space-y-3 sm:space-y-4 pt-1 sm:pt-2">
                            {points.map((point, i) => (
                                <motion.div
                                    key={i}
                                    variants={leftItemVariants}
                                    className="flex items-center gap-3 sm:gap-4 text-white/80 font-medium text-sm sm:text-[15px] group cursor-default"
                                >
                                    <div className="flex items-center justify-center w-5 h-5 rounded-full border border-[#A259FF] bg-[#A259FF]/10 text-[#A259FF] group-hover:bg-[#A259FF] group-hover:text-white transition-all duration-300">
                                        <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={3} />
                                    </div>
                                    <span className="group-hover:text-white transition-colors">{point}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Center Column: Browser Mockup + Widget */}
                    <div className="w-full lg:w-[48%] relative">
                        {/* Browser Window */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ type: "spring", stiffness: 80, damping: 20 }}
                            className="relative rounded-[12px] overflow-hidden border border-white/[0.1] bg-[#0A0A0A] shadow-[0_20px_60px_-10px_rgba(0,0,0,0.8)] w-full max-w-2xl mx-auto z-10 group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                            {/* Browser Header Top (Tabs) */}
                            <div className="bg-[#1e1e1e] border-b border-black flex items-end px-3 pt-3 gap-2 sm:gap-3 relative z-20 overflow-x-auto">
                                {/* Traffic Lights */}
                                <div className="flex gap-1.5 sm:gap-2 pb-3 px-1 sm:px-2">
                                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FF5F56] border border-[#E0443E] cursor-pointer" />
                                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123] cursor-pointer" />
                                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27C93F] border border-[#1AAB29] cursor-pointer" />
                                </div>
                                {/* Active Tab */}
                                <div className="bg-[#2d2d2d] rounded-t-lg px-3 sm:px-4 py-2 flex items-center gap-2 border-t border-x border-white/5 min-w-[140px] sm:min-w-[180px] shadow-[0_-2px_10px_rgba(0,0,0,0.1)]">
                                    <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded bg-[#A259FF] flex items-center justify-center shrink-0">
                                        <Lock className="w-2.5 h-2.5 text-white" />
                                    </div>
                                    <span className="text-[11px] sm:text-xs text-white/90 font-medium truncate">Support FAQ</span>
                                    <X className="w-3 h-3 text-white/40 ml-auto hover:text-white cursor-pointer" />
                                </div>
                                {/* Inactive Tab */}
                                <div className="hidden xs:flex px-3 sm:px-4 py-2 items-center gap-2 border-t border-x border-transparent min-w-[100px] sm:min-w-[140px] opacity-50 hover:opacity-100 cursor-pointer transition-opacity">
                                    <span className="text-[11px] sm:text-xs text-white/70 font-medium">Pricing</span>
                                </div>
                            </div>

                            {/* Browser Address Bar Area */}
                            <div className="bg-[#2d2d2d] border-b border-white/5 p-2 flex items-center gap-2 sm:gap-3 relative z-20">
                                <div className="flex gap-1">
                                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors">
                                        <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/50 rotate-180" />
                                    </div>
                                </div>

                                {/* Address Input */}
                                <div className="flex-1 h-7 sm:h-8 bg-[#1a1a1a] rounded-md flex items-center px-2.5 sm:px-3 text-xs sm:text-[13px] text-white/60 font-medium border border-white/5 truncate">
                                    <Lock className="w-3 h-3 mr-2 text-white/40 shrink-0" />
                                    <span className="truncate">yourwebsite.com/faq</span>
                                </div>
                            </div>

                            {/* Browser Content */}
                            <div className="p-4 sm:p-8 lg:p-12 min-h-[300px] sm:min-h-[400px] bg-gradient-to-br from-[#262626] to-[#0A0A0A] relative overflow-hidden">
                                {/* Subtle top light effect */}
                                <div className="absolute top-0 left-0 right-0 h-40 bg-white/[0.03] blur-3xl pointer-events-none" />

                                <h3 className="text-lg sm:text-[22px] font-medium text-white mb-4 sm:mb-8 relative z-10">Frequently Asked Questions</h3>
                                <div className="space-y-2.5 sm:space-y-3 relative z-10 max-w-md">
                                    {faqs.map((q, i) => (
                                        <motion.div
                                            key={i}
                                            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.08)" }}
                                            className="flex justify-between items-center p-3 sm:p-4 rounded-xl bg-white/[0.04] border border-white/[0.05] text-xs sm:text-[13px] font-medium text-white/90 transition-colors cursor-pointer group/faq"
                                        >
                                            <span>{q}</span>
                                            <ChevronRight className="w-4 h-4 text-white/30 group-hover/faq:text-white/70 group-hover/faq:translate-x-1 transition-all shrink-0" />
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Chat Widget & Toggle Area */}
                        <div className="mt-4 sm:mt-0 sm:absolute sm:right-0 lg:-right-2 sm:bottom-6 z-30 flex justify-center sm:block">
                            <AnimatePresence mode="wait">
                                {isChatOpen ? (
                                    <motion.div
                                        key="widget"
                                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                                        className="relative w-full max-w-[300px]"
                                    >
                                        {/* Widget Window */}
                                        <motion.div
                                            animate={{ y: [0, -8, 0] }}
                                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                            className="rounded-2xl overflow-hidden bg-white shadow-[0_30px_60px_rgba(0,0,0,0.5)] border border-white/10 ring-1 ring-black/5"
                                        >
                                            {/* Widget Header */}
                                            <div className="bg-gradient-to-br from-[#7C3AED] to-[#A259FF] p-3.5 sm:p-4 relative overflow-hidden group/header">
                                                <div className="flex items-center gap-3 relative z-10">
                                                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm relative">
                                                        <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#7C3AED]" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
                                                        </svg>
                                                    </div>
                                                    <div className="flex-1">
                                                        <h4 className="text-xs sm:text-[15px] font-semibold text-white leading-tight">How can we help?</h4>
                                                    </div>
                                                    <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20 transition-colors cursor-pointer" onClick={() => setIsChatOpen(false)}>
                                                        <X className="w-4 h-4 text-white" />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Widget Body */}
                                            <div className="p-3.5 sm:p-4 space-y-3 sm:space-y-4 bg-white relative">
                                                <div className="bg-[#F8F9FA] border border-gray-100 p-3.5 sm:p-4 rounded-xl text-xs sm:text-[13px] text-gray-700 font-medium leading-relaxed shadow-sm relative z-10">
                                                    We're online and ready to help with any questions you have.
                                                </div>

                                                <motion.button
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className="relative w-full bg-[#5C3CFF] hover:bg-[#4E31E0] transition-colors text-white text-xs sm:text-[14px] font-semibold py-3 sm:py-3.5 rounded-xl shadow-[0_4px_14px_0_rgba(92,60,255,0.39)] overflow-hidden"
                                                >
                                                    Ask a question
                                                </motion.button>
                                            </div>

                                            {/* Widget Footer */}
                                            <div className="bg-white px-4 pb-3 pt-1 flex items-center justify-center gap-1.5 text-gray-400 text-[10px] sm:text-[11px] font-medium border-t border-gray-50">
                                                <Lock className="w-3 h-3" />
                                                By SupportPilot
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="button"
                                        initial={{ opacity: 0, scale: 0.5, y: 20 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.5, y: 20 }}
                                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => setIsChatOpen(true)}
                                        className="w-12 h-12 sm:w-14 sm:h-14 bg-[#7C3AED] rounded-full flex items-center justify-center shadow-[0_8px_24px_rgba(124,58,237,0.5)] cursor-pointer"
                                    >
                                        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Right Column */}
                    <motion.div
                        className="w-full lg:w-[18%] xl:w-[15%]"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerVariants}
                    >
                        <motion.p variants={rightItemVariants} className="text-[#A259FF] font-bold text-xs tracking-widest uppercase mb-4 sm:mb-6 flex items-center gap-2">
                            50+ INTEGRATIONS
                        </motion.p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-3">
                            {integrations.map((brand, i) => (
                                <motion.div
                                    key={i}
                                    variants={rightItemVariants}
                                    whileHover={{ x: 5 }}
                                    className="flex items-center gap-3 sm:gap-4 group cursor-pointer"
                                >
                                    <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center ${brand.bg} border border-white/5 shadow-sm group-hover:scale-110 group-hover:border-white/20 transition-all duration-300 relative overflow-hidden shrink-0`}>
                                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        {brand.icon}
                                    </div>
                                    <span className="text-xs sm:text-[14px] font-medium text-white/80 group-hover:text-white transition-colors">
                                        {brand.name}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>

            {/* Background radial gradients for depth */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-[#A259FF]/10 blur-[120px] pointer-events-none rounded-full animate-pulse duration-1000" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] pointer-events-none rounded-full" />
            <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-purple-500/5 blur-[100px] pointer-events-none rounded-full" />
        </section>
    )
}
