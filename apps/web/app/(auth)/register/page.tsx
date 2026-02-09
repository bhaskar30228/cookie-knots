"use client"

import { useAuth, UseRegister } from "@/features/auth/hooks";
import { RegisterSchema } from "@/features/auth/schema";
import { RegisterInput } from "@/features/auth/type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect } from "react"
import { useForm } from "react-hook-form";
import { Mail, Lock, User, Loader2, Sparkles, ArrowRight, Scissors } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
    const router = useRouter();
    const { data: auth, isLoading: authLoading } = useAuth();
    const { mutate, isPending } = UseRegister();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterInput>({
        resolver: zodResolver(RegisterSchema),
    })

    useEffect(() => {
        if (auth) {
            router.replace("/products");
        }
    }, [auth, router])

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7]">
                <Loader2 className="animate-spin text-[#7C9070]" size={40} />
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full flex bg-[#FDFBF7]">
            {/* LEFT SIDE: BRAND VISUALS */}
            <div className="hidden lg:flex lg:w-[55%] relative items-center justify-center overflow-hidden bg-[#7C9070]">
                {/* Texture Overlay */}
                <div
                    className="absolute inset-0 opacity-20 mix-blend-overlay"
                    style={{
                        backgroundImage: `url('https://www.transparenttextures.com/patterns/natural-paper.png')`,
                    }}
                />

                {/* Soft Decorative Orbs */}
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#A4BC92] rounded-full blur-[120px] opacity-40 animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-[#6A7C5F] rounded-full blur-[100px] opacity-50" />

                <div className="relative z-10 p-20 w-full max-w-2xl text-white">
                    <div className="mb-10 inline-flex p-5 rounded-[2rem] bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
                        <Scissors size={48} className="text-white -rotate-45" />
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-8xl font-serif font-bold leading-[0.9] tracking-tight text-white">
                            Join the <br />
                            <span className="text-[#D4E2D4] italic font-light text-white">Creative</span> <br />
                            Circle.
                        </h2>

                        <div className="h-1 w-24 bg-[#A4BC92] rounded-full my-8" />

                        <p className="text-2xl text-white/90 font-light max-w-lg leading-relaxed font-sans">
                            Create an account to save your favorite handmade patterns and track your custom orders.
                        </p>
                    </div>
                </div>

                {/* Branding Footer */}
                <div className="absolute bottom-10 left-20 z-10 flex items-center gap-3 text-white/40">
                    <span className="text-xs font-bold tracking-widest uppercase">Cookie Knots</span>
                    <div className="h-px w-10 bg-white/20" />
                    <span className="text-xs italic tracking-wider">EST. 2024</span>
                </div>
            </div>

            {/* RIGHT SIDE: REGISTER FORM */}
            <div className="w-full lg:w-[45%] flex items-center justify-center p-8 md:p-16 lg:p-24 bg-[#FDFBF7]">
                <div className="w-full max-w-[480px]">
                    <div className="mb-12">
                        <div className="flex items-center gap-2 mb-3">
                            <Sparkles size={20} className="text-[#7C9070]" />
                            <span className="text-sm font-bold tracking-[0.2em] text-[#7C9070] uppercase">
                                Start Your Journey
                            </span>
                        </div>
                        <h1 className="text-5xl font-serif font-bold text-[#2C362B]">Create Account</h1>
                    </div>

                    <form onSubmit={handleSubmit((data) => mutate(data))} className="space-y-10">
                        <div className="space-y-8">
                            {/* Name Field */}
                            <div className="group">
                                <label className="block text-xs font-bold text-[#2C362B] mb-2 ml-1 uppercase tracking-[0.15em]">
                                    Full Name
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        {...register("name")}
                                        className="w-full pl-8 pr-4 py-4 bg-transparent border-b border-[#E8E2D9] outline-none focus:border-[#7C9070] transition-all text-lg placeholder:text-[#D1C7B7] font-medium"
                                        placeholder="John Doe"
                                    />
                                </div>
                                {errors.name && (
                                    <p className="text-red-400 text-sm mt-2 font-medium">{errors.name.message}</p>
                                )}
                            </div>

                            {/* Email Field */}
                            <div className="group">
                                <label className="block text-xs font-bold text-[#2C362B] mb-2 ml-1 uppercase tracking-[0.15em]">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        {...register("email")}
                                        className="w-full pl-8 pr-4 py-4 bg-transparent border-b border-[#E8E2D9] outline-none focus:border-[#7C9070] transition-all text-lg placeholder:text-[#D1C7B7] font-medium"
                                        placeholder="hello@maker.com"
                                    />
                                </div>
                                {errors.email && (
                                    <p className="text-red-400 text-sm mt-2 font-medium">{errors.email.message}</p>
                                )}
                            </div>

                            {/* Password Field */}
                            <div className="group">
                                <label className="block text-xs font-bold text-[#2C362B] mb-2 ml-1 uppercase tracking-[0.15em]">
                                    Create Password
                                </label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        {...register("password")}
                                        className="w-full pl-8 pr-4 py-4 bg-transparent border-b border-[#E8E2D9] outline-none focus:border-[#7C9070] transition-all text-lg placeholder:text-[#D1C7B7] font-medium"
                                        placeholder="••••••••"
                                    />
                                </div>
                                {errors.password && (
                                    <p className="text-red-400 text-sm mt-2 font-medium">{errors.password.message}</p>
                                )}
                            </div>
                        </div>

                        {/* Submit Button (Matching Home Tan Color) */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={isPending}
                                className="w-full py-5 bg-[#D1A084] text-white rounded-full font-bold text-xl shadow-xl shadow-[#D1A084]/20 hover:bg-[#C28E72] hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center gap-4 group"
                            >
                                {isPending ? (
                                    <Loader2 className="animate-spin" size={28} />
                                ) : (
                                    <>
                                        <span>Join the family</span>
                                        <ArrowRight
                                            className="group-hover:translate-x-2 transition-transform"
                                            size={24}
                                        />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    <div className="mt-16 text-center border-t border-[#E8E2D9] pt-8">
                        <p className="text-[#8C7E6A] text-lg">
                            Already a member?{" "}
                            <Link
                                href="/login"
                                className="text-[#7C9070] font-bold hover:text-[#2C362B] transition-colors decoration-[#7C9070] underline-offset-4 hover:underline"
                            >
                                Sign In here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}