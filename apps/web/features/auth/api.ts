import { getSession } from "next-auth/react";
import { updateProfileInput, VerifyUserInput } from "./type";
import { AddressInput, LoginInput, RegisterInput } from "./type";
import { Session } from "inspector/promises";

export async function signIn(data: LoginInput) {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    const response = await fetch(`${backendUrl}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        credentials: "include"
    });
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to login");
    }
    return response.json();
}

export async function getMe() {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
  const response = await fetch(`${backendUrl}/auth/me`, {
    credentials: "include",
  });
  
  if(response.status===401){
    const session=await getSession();
    if(session){
      await fetch(`${backendUrl}/auth/google`,{
        method:"POST",
        credentials:"include",
        headers:{
          "Content-type":"application/json"
        },
        body: JSON.stringify({
                    email: session.user?.email,
                    name: session.user?.name,
                    googleId: (session as any).googleId,
                }),  
      })
      const retry=await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/me`,{
        credentials:"include",
      })
      if (retry.ok) return retry.json();
    }
    throw new Error("Not authenticated");
  }

  if (!response.ok) {
    throw new Error("Not authenticated");
  }

  return response.json();
}

export async function logout(){
   const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    const response = await fetch(`${backendUrl}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to logout");
  }
  return response.json();
}


export async function  register(data:RegisterInput) {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
  const response=await fetch(`${backendUrl}/auth/register`,{
    method:"POST",
    headers: {
      "Content-Type": "application/json", 
    },
    body:JSON.stringify(data),
    credentials:"include"
  })
  if(!response.ok){
    const errorData=await response.json();
    throw new Error(errorData.message)
  }
  return response.json()
}


export async function address(data:AddressInput){
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
  const response=await fetch(`${backendUrl}/auth/user/address`,{
    method:"POST",
    headers: {
      "Content-Type": "application/json", 
    },
    body:JSON.stringify(data),
    credentials:"include"
  })
  if(!response.ok){
    const errorData=await response.json();
    throw new Error(errorData.message)
  }
  return response.json(); 
}


export async function updateUser(data:updateProfileInput){
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
  const response=await fetch(`${backendUrl}/auth/me/profile`,{
    method:"PUT",
    headers:{
      "Content-type":"application/json",
    },
    body:JSON.stringify(data),
    credentials:"include"
  })

  if(!response.ok){
    const errorData=await response.json();
    throw new Error(errorData.message);
  }
  return response.json();
}


export async function verifyOpt(data:VerifyUserInput){
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
  const response=await fetch(`${backendUrl}/auth/verify-otp`,{
    method:"POST",
    headers:{
      "Content-type":"application/json"
    },
    body:JSON.stringify(data),
    credentials:"include"
  })

  if(!response.ok){
    const errorData=await response.json()
    throw new Error(errorData.message)
  }
  const result = await response.json();
  return result.message;
}



export async function VerifyUser(data:string) {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
  const response=await fetch(`${backendUrl}/auth/verify-user`,{
    method:"POST",
    body:JSON.stringify(data),
    credentials:"include"
  })

  if(!response.ok){
    const errorData=await response.json()
    throw new Error(errorData.message)
  }

  const result=await response.json();
  return result;
}