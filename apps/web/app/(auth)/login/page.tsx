"use client";

import { Suspense, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin, useAuth } from "@/features/auth/hooks";
import { LoginSchema } from "@/features/auth/schema";
import { LoginInput } from "@/features/auth/type";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, Sparkles, ArrowRight, Scissors } from "lucide-react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useQueryClient } from "@tanstack/react-query";

function LoginForm() {
  const qc = useQueryClient()
  const { isLoading: authLoading, data } = useAuth();
  const { mutate, isPending } = useLogin();

  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(LoginSchema),
  });

  useEffect(() => {
    if (!authLoading && data) {
      router.replace(redirect);
    }
  }, [router, data, authLoading, redirect]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7]">
        <Loader2 className="animate-spin text-[#7C9070]" size={40} />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex bg-[#FDFBF7]">
      {/* LEFT SIDE: DESIGN & BRANDING */}
      <div className="hidden lg:flex lg:w-[55%] relative items-center justify-center overflow-hidden bg-[#7C9070]">
        <div
          className="absolute inset-0 opacity-20 mix-blend-overlay"
          style={{
            backgroundImage: `url('https://www.transparenttextures.com/patterns/natural-paper.png')`,
          }}
        />
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#A4BC92] rounded-full blur-[120px] opacity-40 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-[#6A7C5F] rounded-full blur-[100px] opacity-50" />

        <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 20 Q 25 40 50 20 T 100 20" fill="none" stroke="white" strokeWidth="0.5" />
          <path d="M0 50 Q 25 70 50 50 T 100 50" fill="none" stroke="white" strokeWidth="0.5" />
          <path d="M0 80 Q 25 100 50 80 T 100 80" fill="none" stroke="white" strokeWidth="0.5" />
        </svg>

        <div className="relative z-10 p-20 w-full max-w-2xl text-white">
          <div className="mb-10 inline-flex p-5 rounded-[2rem] bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
            <Scissors size={48} className="text-white -rotate-45" />
          </div>
          <div className="space-y-6">
            <h2 className="text-8xl font-serif font-bold leading-[0.9] tracking-tight">
              The Art of <br />
              <span className="text-[#D4E2D4] italic font-light">Handmade</span> <br />
              Knots.
            </h2>
            <div className="h-1 w-24 bg-[#A4BC92] rounded-full my-8" />
            <p className="text-2xl text-white/90 font-light max-w-lg leading-relaxed font-sans">
              Handcrafted crochet magic in every stitch. Discover a collection lovingly crafted with premium yarn and artistry.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: LOGIN FORM */}
      <div className="w-full lg:w-[45%] flex items-center justify-center p-8 md:p-16 lg:p-24 bg-[#FDFBF7]">
        <div className="w-full max-w-[480px]">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={20} className="text-[#7C9070]" />
              <span className="text-sm font-bold tracking-[0.2em] text-[#7C9070] uppercase">Welcome Back</span>
            </div>
            <h1 className="text-5xl font-serif font-bold text-[#2C362B]">Sign In</h1>
          </div>

          <form onSubmit={handleSubmit((data) => mutate(data))} className="space-y-10">
            <div className="space-y-8">
              <div className="group">
                <label className="block text-xs font-bold text-[#2C362B] mb-2 ml-1 uppercase tracking-[0.15em]">Email Address</label>
                <input
                  type="email"
                  {...register("email")}
                  className="w-full pl-8 pr-4 py-4 bg-transparent border-b border-[#E8E2D9] outline-none focus:border-[#7C9070] transition-all text-lg placeholder:text-[#D1C7B7] font-medium"
                  placeholder="example@mail.com"
                />
                {errors.email && <p className="text-red-400 text-sm mt-2 font-medium">{errors.email.message}</p>}
              </div>

              <div className="group">
                <div className="flex justify-between items-center mb-2 ml-1">
                  <label className="text-xs font-bold text-[#2C362B] uppercase tracking-[0.15em]">Password</label>
                  <Link href="#" className="text-xs font-bold text-[#7C9070] hover:text-[#2C362B] transition-colors uppercase tracking-widest">Forgot?</Link>
                </div>
                <input
                  type="password"
                  {...register("password")}
                  className="w-full pl-8 pr-4 py-4 bg-transparent border-b border-[#E8E2D9] outline-none focus:border-[#7C9070] transition-all text-lg placeholder:text-[#D1C7B7] font-medium"
                  placeholder="••••••••"
                />
                {errors.password && <p className="text-red-400 text-sm mt-2 font-medium">{errors.password.message}</p>}
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isPending}
                className="w-full py-5 bg-[#D1A084] text-white rounded-full font-bold text-xl shadow-xl shadow-[#D1A084]/20 hover:bg-[#C28E72] hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center gap-4 group"
              >
                {isPending ? <Loader2 className="animate-spin" size={28} /> : (
                  <>
                    <span>Sign In to Shop</span>
                    <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-16 text-center border-t border-[#E8E2D9] pt-8">
            <p className="text-[#8C7E6A] text-lg">
              New to our family?{" "}
              <Link href="/register" className="text-[#7C9070] font-bold hover:text-[#2C362B] transition-colors decoration-[#7C9070] underline-offset-4 hover:underline">
                Join the Knot
              </Link>
              <button
  onClick={() => signIn("google", { callbackUrl: "/auth/callback" })}
>
  Continue with Google
</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7]">
        <Loader2 className="animate-spin text-[#7C9070]" size={40} />
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}