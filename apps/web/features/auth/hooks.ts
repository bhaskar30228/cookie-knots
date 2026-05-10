"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AddressInput, LoginInput, RegisterInput, VerifyUserInput } from "./type";
import { getMe, logout, signIn, register, address, updateUser, verifyOpt, VerifyUser } from "./api";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { getErrorMessage } from "./error";
import { updateProfileInput } from "./type";
export function useLogin() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const rediect=searchParams.get("redirect") || "/";
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: LoginInput) => signIn(data),
        onSuccess: (data) => {
            toast.success(data.message)
            queryClient.invalidateQueries({ queryKey: ['auth'] });   
            router.push(rediect) 
        },
        onError: (error) => {
            toast.error(getErrorMessage(error))
            console.error("Login failed:", error.message);
        }
    });
}

export function useAuth() {
    return useQuery({
        queryKey: ["auth"],
        queryFn: getMe,
        retry: false,
    });
}


export function useLogout() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: logout,
        onSuccess: (data) => {
            toast.success(data.message)
            queryClient.setQueryData(["auth"], null);
            queryClient.invalidateQueries({ queryKey: ["auth"] })
        },
        onError: (error) => {
            toast.error(getErrorMessage(error))
        }
    })
}

export function UseRegister() {
  return useMutation({
    mutationFn: (data: RegisterInput & { idempotencyKey: string }) =>
    register(data),
    retry: (failureCount, error: any) => {
      if (!error?.status) return failureCount < 3;
      if (error.status >= 500) return failureCount < 3;
      return false;
    },

    retryDelay: (attempt) =>
      Math.min(1000 * 2 ** attempt, 5000),

    onSuccess: (data) => {
      toast.success(data.message);
    },

    onError: (error: any) => {
      toast.error(error.message || "Registration failed");
    },
  });
}

export function useAddAddress() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: AddressInput) => address(data),
        onSuccess: (data) => {
            toast.success(data.message)
            qc.invalidateQueries({ queryKey: ["auth"] });
        },
        onError: (error) => {
            toast.error(getErrorMessage(error))
        }
    })
}


export function useUpdateUser() {
    const qcc = useQueryClient();
    return useMutation({
        mutationFn: (data: updateProfileInput) => updateUser(data),
        onSuccess: (data) => {
            toast.success(data.message)
            qcc.invalidateQueries({ queryKey: ["auth"] })
        },
        onError: (error) => {
            toast.error(getErrorMessage(error))
        }
    })
}



export function useVerifyOpt(){
    const router=useRouter()
    return useMutation({
        mutationFn:(data:VerifyUserInput)=> verifyOpt(data),
        onSuccess:(data)=>{
            toast.success(data.message)
            router.push("/login")
        },
        onError:(error)=>{
            toast.error(error.message)
        }
    })
}


export function useVerifyUser(){
    return useMutation({
        mutationFn:(id:string)=>VerifyUser(id),
        onSuccess:(data)=>{
            toast.success(data.message)
        },
        onError:(error)=>{
            toast.error(error.message)
        }
    })
}