import { NextResponse } from "next/server";

export async function GET(request:Request){
    const {searchParams}=new URL(request.url)
    const backendUrl=process.env.BACKEND_URL;
    
    // try{
    //     const res=await fetch(`${backendUrl}/products?${searchParams.toString()}`)
    // }
}