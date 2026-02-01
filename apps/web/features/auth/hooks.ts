"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LoginInput } from "./type";
import { getMe, signIn } from "./api";
import { useRouter } from "next/navigation";

export function useLogin() {
    const router = useRouter();
  const queryClient = useQueryClient();
    return useMutation({
        mutationFn:(data:LoginInput) => signIn(data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['auth']});
            router.push('/');
        },
        onError: (error: any) => {
            console.error("Login failed:", error.message);
        }
        
    });
  
}

export function useAuth() {
    return useQuery({
    queryKey: ["auth"],
    queryFn: getMe,
    retry: false, // IMPORTANT: 401 is expected
  });
}