"use client"

import { useAuth, UseRegister, useVerifyOpt } from "@/features/auth/hooks";
import { RegisterSchema } from "@/features/auth/schema";
import { RegisterInput } from "@/features/auth/type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react" // Added useState
import { useForm } from "react-hook-form";
import { Mail, Loader2, Sparkles, ArrowRight, Scissors, X } from "lucide-react";
import Link from "next/link";
import OtpInput from "@/components/auth/OtpInput"; // Assuming you created this earlier

export default function RegisterPage() {
    const router = useRouter();
    const { data: auth, isLoading: authLoading } = useAuth();

    // States for Modal
    const [showOtpModal, setShowOtpModal] = useState(false);
    const [userId, setUserId] = useState<string | null>(null);

    const { mutate: registerMutate, isPending: isRegistering } = UseRegister();
    const { mutate: verifyMutate, isPending: isVerifying } = useVerifyOpt();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterInput>({
        resolver: zodResolver(RegisterSchema),
    })

    useEffect(() => {
        if (auth && !showOtpModal) {
            router.replace("/products");
        }
    }, [auth, router, showOtpModal])

    const onRegisterSubmit = (data: RegisterInput) => {
        const idempotencyKey = crypto.randomUUID();

        registerMutate(
            {
                ...data,
                idempotencyKey,
            },
            {
                onSuccess: (response) => {
                    setUserId(response.userId);
                    setShowOtpModal(true);
                },
            }
        );
    };

    const handleOtpComplete = (otp: string) => {
        if (userId) {
            verifyMutate({ userId, otp });
        }
    };

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7]">
                <Loader2 className="animate-spin text-[#7C9070]" size={40} />
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full flex bg-[#FDFBF7] relative">
            {/* OTP MODAL OVERLAY */}
            {showOtpModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#2C362B]/60 backdrop-blur-sm">
                    <div className="bg-[#FDFBF7] w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl border border-[#E8E2D9] relative animate-in fade-in zoom-in duration-300">
                        <button
                            onClick={() => setShowOtpModal(false)}
                            className="absolute top-6 right-6 text-[#8C7E6A] hover:text-[#2C362B] transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-[#7C9070]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Mail className="text-[#7C9070]" size={32} />
                            </div>
                            <h2 className="text-3xl font-serif font-bold text-[#2C362B] mb-2">Verify Email</h2>
                            <p className="text-[#8C7E6A] mb-8">We've sent a 6-digit code to your email. Please enter it below to activate your account.</p>

                            <OtpInput
                                onComplete={handleOtpComplete}
                                disabled={isVerifying}
                            />

                            {isVerifying && (
                                <div className="mt-6 flex items-center justify-center gap-2 text-[#7C9070] font-medium">
                                    <Loader2 className="animate-spin" size={20} />
                                    <span>Verifying...</span>
                                </div>
                            )}

                            <p className="mt-8 text-sm text-[#8C7E6A]">
                                Didn't get the code? <button className="text-[#7C9070] font-bold hover:underline">Resend</button>
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* LEFT SIDE: BRAND VISUALS (Existing code) */}
            <div className="hidden lg:flex lg:w-[55%] relative items-center justify-center overflow-hidden bg-[#7C9070]">
                {/* ... existing visuals ... */}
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
            </div>

            {/* RIGHT SIDE: REGISTER FORM */}
            <div className="w-full lg:w-[45%] flex items-center justify-center p-8 md:p-16 lg:p-24 bg-[#FDFBF7]">
                <div className="w-full max-w-[480px]">
                    <div className="mb-12">
                        <div className="flex items-center gap-2 mb-3">
                            <Sparkles size={20} className="text-[#7C9070]" />
                            <span className="text-sm font-bold tracking-[0.2em] text-[#7C9070] uppercase">Start Your Journey</span>
                        </div>
                        <h1 className="text-5xl font-serif font-bold text-[#2C362B]">Create Account</h1>
                    </div>

                    <form onSubmit={handleSubmit(onRegisterSubmit)} className="space-y-10">
                        {/* Fields (Name, Email, Password - same as your original) */}
                        <div className="space-y-8">
                            {/* Name Field */}
                            <div className="group">
                                <label className="block text-xs font-bold text-[#2C362B] mb-2 ml-1 uppercase tracking-[0.15em]">Full Name</label>
                                <input type="text" {...register("name")} className="w-full pl-2 pr-4 py-4 bg-transparent border-b border-[#E8E2D9] outline-none focus:border-[#7C9070] transition-all text-lg placeholder:text-[#D1C7B7] font-medium" placeholder="John Doe" />
                                {errors.name && <p className="text-red-400 text-sm mt-2 font-medium">{errors.name.message}</p>}
                            </div>
                            {/* Email Field */}
                            <div className="group">
                                <label className="block text-xs font-bold text-[#2C362B] mb-2 ml-1 uppercase tracking-[0.15em]">Email Address</label>
                                <input type="email" {...register("email")} className="w-full pl-2 pr-4 py-4 bg-transparent border-b border-[#E8E2D9] outline-none focus:border-[#7C9070] transition-all text-lg placeholder:text-[#D1C7B7] font-medium" placeholder="hello@maker.com" />
                                {errors.email && <p className="text-red-400 text-sm mt-2 font-medium">{errors.email.message}</p>}
                            </div>
                            {/* Password Field */}
                            <div className="group">
                                <label className="block text-xs font-bold text-[#2C362B] mb-2 ml-1 uppercase tracking-[0.15em]">Create Password</label>
                                <input type="password" {...register("password")} className="w-full pl-2 pr-4 py-4 bg-transparent border-b border-[#E8E2D9] outline-none focus:border-[#7C9070] transition-all text-lg placeholder:text-[#D1C7B7] font-medium" placeholder="••••••••" />
                                {errors.password && <p className="text-red-400 text-sm mt-2 font-medium">{errors.password.message}</p>}
                            </div>
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={isRegistering}
                                className="w-full py-5 bg-[#D1A084] text-white rounded-full font-bold text-xl shadow-xl shadow-[#D1A084]/20 hover:bg-[#C28E72] hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center gap-4 group disabled:opacity-50"
                            >
                                {isRegistering ? <Loader2 className="animate-spin" size={28} /> : (
                                    <>
                                        <span>Join the family</span>
                                        <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    <div className="mt-16 text-center border-t border-[#E8E2D9] pt-8">
                        <p className="text-[#8C7E6A] text-lg">
                            Already a member? <Link href="/login" className="text-[#7C9070] font-bold hover:text-[#2C362B] transition-colors decoration-[#7C9070] underline-offset-4 hover:underline">Sign In here</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}