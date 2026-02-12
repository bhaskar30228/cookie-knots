import { CreateCategoryInput } from "./schema";

export async function fetchCategories(queryParams?:Record<string,string|number|boolean>){
    const backendUrl=process.env.NEXT_PUBLIC_BACKEND_URL;
    const url=new URL(`${backendUrl}/category`);
    console.log(url.toString(),"fetching categories");
    if(queryParams){
        Object.entries(queryParams).forEach(([key,value])=>{
            url.searchParams.append(key,String(value));
        });
    }
    const response=await fetch(url.toString(),{
        credentials:"include"
    });
    
    if(!response.ok){
        throw new Error('Failed to fetch categies');
    }
    return response.json();
}


export async function createCategory(data:CreateCategoryInput) {
    const backendUrl=process.env.NEXT_PUBLIC_BACKEND_URL;
    const response=await fetch(`${backendUrl}/admin/category`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        credentials:"include",
        body:JSON.stringify(data),
    });
     if(!response.ok){
        throw new Error('Failed to create category');
    }
    return response.json();
}