"use client";

import { useState, useEffect, Suspense } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast from "react-hot-toast";
import Link from "next/link";
import { Loader2, BotMessageSquare, Mail, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = useSession();

  const [isLoading, setIsLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const errorParam = searchParams.get("error");
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  // Redirect if already authenticated
  useEffect(() => {
    if (status === "authenticated") {
      router.replace(callbackUrl);
    }
  }, [status, callbackUrl, router]);

  const getErrorMessage = (err: string | null) => {
    if (!err) return null;
    switch (err) {
      case "OAuthSignin":
      case "OAuthCallback":
        return "Could not connect with social provider. Please verify provider settings or sign in with email.";
      case "OAuthAccountNotLinked":
        return "This email is already associated with another login method. Please sign in using your original method.";
      case "CredentialsSignin":
        return "Invalid email or password. Please try again.";
      case "SessionRequired":
        return "Please sign in to access that page.";
      default:
        return "An authentication error occurred. Please try again.";
    }
  };

  const errorMessage = getErrorMessage(errorParam);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: z.infer<typeof loginSchema>) => {
    setIsLoading(true);
    try {
      const result = await signIn("credentials", {
        email: data.email.toLowerCase().trim(),
        password: data.password,
        redirect: false,
      });

      setIsLoading(false);

      if (result?.error) {
        toast.error(result.error);
      } else {
        toast.success("Logged in successfully!");
        window.location.href = callbackUrl;
      }
    } catch {
      setIsLoading(false);
      toast.error("An unexpected error occurred during login.");
    }
  };

  const handleOAuthLogin = async (provider: string) => {
    setOauthLoading(provider);
    try {
      await signIn(provider, { callbackUrl });
    } catch (err) {
      setOauthLoading(null);
      toast.error(`Failed to initiate ${provider} sign-in`);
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
        {/* Title */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#111827] mb-2">
            Welcome back
          </h1>
          <p className="text-[#6B7280] text-xs sm:text-sm">
            Sign in to continue to your workspace.
          </p>
        </div>

        {/* Error Alert if redirected from OAuth error */}
        {errorMessage && (
          <div className="mb-6 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="leading-relaxed">{errorMessage}</div>
          </div>
        )}

        {/* Social Login */}
        <div className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-8">
          {/* Google */}
          <button
            type="button"
            onClick={() => handleOAuthLogin("google")}
            disabled={!!oauthLoading || isLoading}
            className="w-full h-[46px] sm:h-[48px] px-4 flex items-center justify-center gap-3 bg-white border border-gray-300 rounded-xl text-[#111827] font-medium text-xs sm:text-sm hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#E5E7EB] focus:ring-offset-1 disabled:opacity-60 cursor-pointer"
          >
            {oauthLoading === "google" ? (
              <Loader2 className="w-4 h-4 animate-spin text-gray-600" />
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
            )}
            <span className="truncate">Continue with Google</span>
          </button>

          {/* GitHub */}
          <button
            type="button"
            onClick={() => handleOAuthLogin("github")}
            disabled={!!oauthLoading || isLoading}
            className="w-full h-[46px] sm:h-[48px] px-4 flex items-center justify-center gap-3 bg-white border border-gray-300 rounded-xl text-[#111827] font-medium text-xs sm:text-sm hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#E5E7EB] focus:ring-offset-1 disabled:opacity-60 cursor-pointer"
          >
            {oauthLoading === "github" ? (
              <Loader2 className="w-4 h-4 animate-spin text-gray-600" />
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="shrink-0 text-[#111827]">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            )}
            <span className="truncate">Continue with GitHub</span>
          </button>
        </div>

        {/* Divider */}
        <div className="relative mb-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#E5E7EB]" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white px-3 text-[#6B7280] uppercase tracking-wider font-medium">Or</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-xs sm:text-sm font-medium text-[#111827]">
              Business Email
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

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-xs sm:text-sm font-medium text-[#111827]">
                Password
              </label>
              <Link href="/forgot-password" className="text-xs font-medium text-[#2563EB] hover:text-[#1D4ED8] transition-colors">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 sm:pl-4 flex items-center pointer-events-none text-[#6B7280]">
                <Lock className="h-4 sm:h-5 w-4 sm:w-5" />
              </div>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
                className={`w-full min-w-0 h-[48px] sm:h-[52px] pl-10 sm:pl-11 pr-11 rounded-xl border bg-white text-[#111827] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all placeholder:text-[#9CA3AF] tracking-wide ${
                  errors.password ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" : "border-[#E5E7EB]"
                }`}
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 sm:pr-4 flex items-center text-[#6B7280] hover:text-[#111827] transition-colors focus:outline-none cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 sm:h-5 w-4 sm:w-5" /> : <Eye className="h-4 sm:h-5 w-4 sm:w-5" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading || !!oauthLoading}
            className="w-full h-[46px] sm:h-[48px] mt-2 bg-[#111827] hover:bg-black text-white rounded-xl font-medium text-sm transition-all flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#111827] focus:ring-offset-2 cursor-pointer shadow-sm"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 sm:h-5 w-4 sm:w-5 animate-spin" />
            ) : (
              "Log in with email"
            )}
          </button>
        </form>
      </motion.div>

      {/* Footer */}
      <div className="text-center text-[#6B7280] text-xs px-4 mt-2">
        <p>
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-semibold text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
        <p className="mt-2.5 text-[11px] text-[#9CA3AF]">
          By continuing, you agree to our{" "}
          <a href="#" className="underline hover:text-[#111827]">Terms of Service</a> and{" "}
          <a href="#" className="underline hover:text-[#111827]">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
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
        <Link href="/register">
          <button className="text-xs sm:text-sm font-medium text-[#111827] hover:text-black bg-transparent hover:bg-black/5 px-3 sm:px-4 py-1.5 sm:py-2 transition-colors border border-[#E5E7EB] rounded-lg cursor-pointer">
            Sign up free
          </button>
        </Link>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-6 sm:py-10 w-full">
        <Suspense fallback={<div className="p-8 text-center text-sm text-gray-500">Loading sign in...</div>}>
          <LoginForm />
        </Suspense>
      </main>
    </div>
  );
}
