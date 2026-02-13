"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AddressInput, LoginInput, RegisterInput, VerifyUserInput } from "./type";
import { getMe, logout, signIn, register, address, updateUser, verifyUser } from "./api";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { getErrorMessage } from "./error";
import { updateProfileInput } from "./type";
import { error } from "console";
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
        mutationFn: (data: RegisterInput) => register(data),
        onSuccess: (data) => {
            toast.success(data.message);
        },
        onError: (error) => {
            toast.error(getErrorMessage(error))
        }
    })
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



export function useVerifyUser(){
    const router=useRouter()
    return useMutation({
        mutationFn:(data:VerifyUserInput)=> verifyUser(data),
        onSuccess:(data)=>{
            toast.success(data)
            router.push("/login")
        },
        onError:(error)=>{
            toast.error(error.message)
        }
    })
}