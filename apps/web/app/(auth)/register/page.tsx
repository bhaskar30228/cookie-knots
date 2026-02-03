"use client"

import { useAuth, UseRegister } from "@/features/auth/hooks";
import { RegisterSchema } from "@/features/auth/schema";
import { RegisterInput } from "@/features/auth/type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect } from "react"
import { useForm } from "react-hook-form";

export default function RegisterPage(){
    const router=useRouter();
    const { data: auth, isLoading: authLoading } = useAuth();
    const {mutate,isPending}=UseRegister();

    const {
        register,
        handleSubmit,
        formState:{errors},
    }=useForm<RegisterInput>({
        resolver:zodResolver(RegisterSchema),
    })

    useEffect(()=>{
        if(auth){
            router.replace("/products");
        }
    },[auth,router])

    if(authLoading){
        return <p>Checking authentication........</p>
    }

    return(
        <div>
            <form
               onSubmit={handleSubmit((data)=>mutate(data))}
                >   
                    <h1>Register</h1>
                    <input type="text" {...register("name")}/>
                    {errors.name && (
                        <p>{errors.name.message}</p>
                    )}
                    <input type="email" {...register("email")}/>
                    {errors.email &&(
                        <p>{errors.email.message}</p>
                    )}

                    <input type="password" {...register("password")}/>
                    {errors.password && (
                        <p>{errors.password.message}</p>
                    )}
                    <button
                        type="submit"
                        disabled={isPending}
                        >{isPending?"Registering":"Register"}</button>
                    
            </form>
        </div>
    )
}