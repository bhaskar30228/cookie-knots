"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useLogin, useAuth } from "@/features/auth/hooks";
import { LoginSchema } from "@/features/auth/schema";
import { LoginInput } from "@/features/auth/type";
import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const {  isLoading: authLoading ,data} = useAuth();
  const { mutate, isPending } = useLogin();
  const searchParams=useSearchParams();
  const redirect=searchParams.get("redirect") || "/";
  const router=useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(LoginSchema),
  });
  
  useEffect(()=>{
    if(!authLoading && data){
      router.replace(redirect)

    }
  },[router,data,authLoading,redirect])

  if (authLoading) {
    return <p>Checking authentication...</p>;
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit((data) => mutate(data))}
        className="bg-white p-6 rounded shadow-md w-full max-w-sm"
      >
        <h1 className="font-bold text-lg mb-4">Login</h1>

        <input
          type="email"
          {...register("email")}
          className="w-full px-3 py-2 border rounded mb-1"
          placeholder="Email"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mb-2">
            {errors.email.message}
          </p>
        )}

        <input
          type="password"
          {...register("password")}
          className="w-full px-3 py-2 border rounded mb-1"
          placeholder="Password"
        />
        {errors.password && (
          <p className="text-red-500 text-sm mb-3">
            {errors.password.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-blue-500 text-white py-2 rounded disabled:opacity-50"
        >
          {isPending ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
