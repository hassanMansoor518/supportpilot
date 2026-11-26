"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast from "react-hot-toast";
import {
  Loader2,
  BotMessageSquare,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Check,
} from "lucide-react";
import { motion } from "framer-motion";

const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

function PasswordStrength({ password }: { password?: string }) {
  const requirements = [
    { label: "At least 6 characters", valid: (password?.length || 0) >= 6 },
    { label: "Uppercase letter", valid: /[A-Z]/.test(password || "") },
    { label: "Lowercase letter", valid: /[a-z]/.test(password || "") },
    { label: "Number", valid: /[0-9]/.test(password || "") },
  ];

  return (
    <div className="space-y-2 mt-4 bg-[#FAFAFA] p-3.5 sm:p-4 rounded-xl border border-[#E5E7EB]">
      {requirements.map((req, i) => (
        <div key={i} className="flex items-center gap-2.5 text-xs">
          <div
            className={`flex items-center justify-center w-4 h-4 rounded-full transition-colors ${
              req.valid ? "bg-green-500 text-white" : "bg-gray-200 text-transparent"
            }`}
          >
            <Check className="w-3 h-3" />
          </div>
          <span
            className={
              req.valid
                ? "text-[#111827] font-medium transition-colors"
                : "text-[#6B7280] transition-colors"
            }
          >
            {req.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onChange",
  });

  const passwordValue = watch("password");

  if (!token) {
    return (
      <div className="w-full max-w-[440px] mx-auto p-4 sm:p-8 bg-white text-center">
        <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-red-100 shadow-sm">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#111827] mb-2">
          Invalid Reset Link
        </h1>
        <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed mb-6">
          This password reset link is invalid or incomplete. Please request a new link from the forgot password page.
        </p>
        <Link href="/forgot-password" className="block w-full">
          <button
            type="button"
            className="w-full h-[46px] bg-[#111827] hover:bg-black text-white rounded-xl font-medium text-xs sm:text-sm transition-colors cursor-pointer"
          >
            Request New Reset Link
          </button>
        </Link>
      </div>
    );
  }

  const onSubmit = async (data: ResetPasswordFormData) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          password: data.password,
        }),
      });

      const json = await res.json();
      setIsLoading(false);

      if (!res.ok) {
        toast.error(json.message || "Failed to reset password");
        return;
      }

      setIsSuccess(true);
      toast.success("Password reset successfully!");

      // Auto redirect to login after 2 seconds
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch {
      setIsLoading(false);
      toast.error("An error occurred while resetting your password.");
    }
  };

  return (
    <div className="w-full max-w-[440px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full p-4 sm:p-8 bg-white"
      >
        {!isSuccess ? (
          <>
            <div className="text-center mb-6 sm:mb-8">
              <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#111827] mb-2">
                Set new password
              </h1>
              <p className="text-[#6B7280] text-xs sm:text-sm">
                Your new password must be at least 6 characters.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* New Password */}
              <div className="space-y-1.5">
                <label className="text-xs sm:text-sm font-medium text-[#111827]">
                  New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 sm:pl-4 flex items-center pointer-events-none text-[#6B7280]">
                    <Lock className="h-4 sm:h-5 w-4 sm:w-5" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="••••••••"
                    className={`w-full min-w-0 h-[48px] sm:h-[50px] pl-10 sm:pl-11 pr-11 rounded-xl border bg-white text-[#111827] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all placeholder:text-[#9CA3AF] tracking-wide ${
                      errors.password
                        ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
                        : "border-[#E5E7EB]"
                    }`}
                    {...register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 sm:pr-4 flex items-center text-[#6B7280] hover:text-[#111827] transition-colors focus:outline-none cursor-pointer"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 sm:h-5 w-4 sm:w-5" />
                    ) : (
                      <Eye className="h-4 sm:h-5 w-4 sm:w-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label className="text-xs sm:text-sm font-medium text-[#111827]">
                  Confirm New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 sm:pl-4 flex items-center pointer-events-none text-[#6B7280]">
                    <Lock className="h-4 sm:h-5 w-4 sm:w-5" />
                  </div>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="••••••••"
                    className={`w-full min-w-0 h-[48px] sm:h-[50px] pl-10 sm:pl-11 pr-11 rounded-xl border bg-white text-[#111827] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all placeholder:text-[#9CA3AF] tracking-wide ${
                      errors.confirmPassword
                        ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
                        : "border-[#E5E7EB]"
                    }`}
                    {...register("confirmPassword")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 sm:pr-4 flex items-center text-[#6B7280] hover:text-[#111827] transition-colors focus:outline-none cursor-pointer"
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 sm:h-5 w-4 sm:w-5" />
                    ) : (
                      <Eye className="h-4 sm:h-5 w-4 sm:w-5" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              <PasswordStrength password={passwordValue} />

              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-[46px] sm:h-[48px] mt-4 bg-[#111827] hover:bg-black text-white rounded-xl font-medium text-sm transition-all flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#111827] focus:ring-offset-2 cursor-pointer shadow-sm"
              >
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 sm:h-5 w-4 sm:w-5 animate-spin" />
                ) : (
                  "Reset password"
                )}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-100 shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#111827] mb-2">
              Password updated!
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed mb-6">
              Your password has been reset successfully. Redirecting you to the sign in page...
            </p>
            <Link href="/login" className="block w-full">
              <button
                type="button"
                className="w-full h-[46px] bg-[#111827] hover:bg-black text-white rounded-xl font-medium text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                Go to Sign In <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default function ResetPasswordPage() {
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
            Sign in
          </button>
        </Link>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-6 sm:py-10 w-full">
        <Suspense fallback={<div className="p-8 text-center text-sm text-gray-500">Loading reset form...</div>}>
          <ResetPasswordForm />
        </Suspense>
      </main>
    </div>
  );
}
