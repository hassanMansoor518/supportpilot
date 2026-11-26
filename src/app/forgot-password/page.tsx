"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast from "react-hot-toast";
import { Loader2, BotMessageSquare, Mail, ArrowLeft, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email }),
      });

      const json = await res.json();
      setIsLoading(false);

      if (!res.ok) {
        toast.error(json.message || "Failed to process request");
        return;
      }

      setSubmittedEmail(data.email);
      setIsSubmitted(true);
      toast.success("Password reset instructions sent!");
    } catch {
      setIsLoading(false);
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans w-full max-w-full overflow-x-hidden">
      {/* Responsive In-Flow Header */}
      <header className="w-full px-4 sm:px-6 md:px-8 py-4 sm:py-5 flex items-center justify-between shrink-0 border-b border-gray-100 sm:border-transparent">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
          <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-xl bg-indigo-600 flex items-center justify-center shrink-0">
            <BotMessageSquare className="w-5 sm:w-6 h-5 sm:h-6 text-white" />
          </div>
          <div>
            <div className="font-bold tracking-tight text-[#111827] text-base sm:text-lg leading-none">SupportPilot</div>
            <div className="text-[10px] sm:text-xs text-[#6B7280] font-medium mt-1">AI Customer Support Platform</div>
          </div>
        </Link>
        <Link href="/login">
          <button className="text-xs sm:text-sm font-medium text-[#111827] hover:text-black bg-transparent hover:bg-black/5 px-3 sm:px-4 py-1.5 sm:py-2 transition-colors border border-[#E5E7EB] rounded-lg cursor-pointer">
            Back to log in
          </button>
        </Link>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-6 sm:py-10 w-full">
        <div className="w-full max-w-[440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full p-4 sm:p-8 bg-white"
          >
            {!isSubmitted ? (
              <>
                <div className="text-center mb-6 sm:mb-8">
                  <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#111827] mb-2">
                    Forgot password?
                  </h1>
                  <p className="text-[#6B7280] text-xs sm:text-sm">
                    Enter the email address associated with your account, and we&apos;ll send you a link to reset your password.
                  </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs sm:text-sm font-medium text-[#111827]">
                      Your Registered Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 sm:pl-4 flex items-center pointer-events-none text-[#6B7280]">
                        <Mail className="h-4 sm:h-5 w-4 sm:w-5" />
                      </div>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="name@company.com"
                        className={`w-full min-w-0 h-[48px] sm:h-[52px] pl-10 sm:pl-11 pr-4 rounded-xl border bg-white text-[#111827] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all placeholder:text-[#9CA3AF] ${
                          errors.email ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" : "border-[#E5E7EB]"
                        }`}
                        {...register("email")}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-[46px] sm:h-[48px] mt-4 bg-[#111827] hover:bg-black text-white rounded-xl font-medium text-sm transition-all flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#111827] focus:ring-offset-2 cursor-pointer shadow-sm"
                  >
                    {isLoading ? (
                      <Loader2 className="mr-2 h-4 sm:h-5 w-4 sm:w-5 animate-spin" />
                    ) : (
                      "Send reset instructions"
                    )}
                  </button>
                </form>

                <div className="text-center mt-6">
                  <Link
                    href="/login"
                    className="inline-flex items-center text-xs sm:text-sm font-semibold text-[#6B7280] hover:text-[#111827] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to log in
                  </Link>
                </div>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-emerald-100 shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#111827] mb-2">
                  Check your inbox
                </h2>
                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed mb-6">
                  If an account exists for <strong className="text-[#111827]">{submittedEmail}</strong>, you will receive an email with password reset instructions shortly.
                </p>

                <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100 text-xs text-[#6B7280] mb-6 leading-relaxed">
                  Did not receive an email? Check your spam folder, or try requesting a new link.
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="w-full h-[44px] bg-white border border-[#E5E7EB] hover:bg-gray-50 text-[#111827] rounded-xl font-medium text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    Send to a different email
                  </button>

                  <Link href="/login" className="block w-full">
                    <button
                      type="button"
                      className="w-full h-[44px] bg-[#111827] hover:bg-black text-white rounded-xl font-medium text-xs sm:text-sm transition-colors cursor-pointer"
                    >
                      Return to log in
                    </button>
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
