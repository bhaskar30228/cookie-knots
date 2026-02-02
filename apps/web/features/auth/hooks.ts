"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LoginInput } from "./type";
import { getMe, logout, signIn } from "./api";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { getErrorMessage } from "./error";

export function useLogin() {
    const router = useRouter();
  const queryClient = useQueryClient();
    return useMutation({
        mutationFn:(data:LoginInput) => signIn(data),
        onSuccess: (data) => {
            toast.success(data.message)
            queryClient.invalidateQueries({queryKey: ['auth']});
            router.push('/');
        },
        onError: (error: any) => {
            toast.error(getErrorMessage(error))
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


export function useLogout(){
    const queryClient=useQueryClient();
    return useMutation({
        mutationFn:logout,
        onSuccess:(data)=>{
            toast.success(data.message)
            queryClient.setQueryData(["auth"],null);
            queryClient.invalidateQueries({queryKey:["auth"]})
        },
        onError:(error)=>{
            toast.error(getErrorMessage(error))
        }
    })
}