import { updateProfileInput, VerifyUserInput } from "./type";
import { AddressInput, LoginInput, RegisterInput } from "./type";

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
  let response = await fetch(`${backendUrl}/auth/me`, {
    credentials: "include",
  });
  if (response.status === 401) {
    const refreshResponse = await fetch(`${backendUrl}/auth/refresh`, {
      method: "POST",
      credentials: "include",
    });
    
   if (!refreshResponse.ok) {
        return null;
    }
   response = await fetch(`${backendUrl}/auth/me`, {
      credentials: "include",
    });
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


export async function  register(data:RegisterInput & {idempotencyKey:string}) {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    const controller = new AbortController();

  const response=await fetch(`${backendUrl}/auth/register`,{
    method:"POST",
    headers: {
      "Content-Type": "application/json", 
      "Idempotency-Key": data.idempotencyKey,
    },
    body:JSON.stringify(data),
    credentials:"include",
    signal:controller.signal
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