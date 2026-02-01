"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import {useLogin} from "@/features/auth/hooks";
import { useAuth } from "@/features/auth/hooks";

export default function LoginPage() {
  const router = useRouter();

  const { data: auth, isLoading: authLoading } = useAuth();
  const {  error, mutate,isPending } = useLogin();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  useEffect(() => {
    if (auth) {
      router.replace("/products");
    }
  }, [auth, router]);

  if (authLoading) {
    return <p>Checking authentication...</p>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({ email, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        className="bg-white p-6 rounded shadow-md w-full max-w-sm"
        onSubmit={handleSubmit}
      >
        <h1 className="font-bold text-lg mb-4">Login</h1>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-3 py-2 border rounded mb-3"
          placeholder="Email"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-3 py-2 border rounded mb-4"
          placeholder="Password"
        />

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-blue-500 text-white py-2 rounded disabled:opacity-50"
        >
          {isPending ? "Logging in..." : "Login"}
        </button>

        {error && (
          <p className="text-red-500 text-sm mt-3">
            {(error as Error).message}
          </p>
        )}
      </form>
    </div>
  );
}
