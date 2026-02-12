import {CreateProductInput,UpdateProductInput} from './types';

export async function fetchProducts(queryParams?:Record<string,string|number|boolean>){
    const backendUrl=process.env.NEXT_PUBLIC_BACKEND_URL;
    const url=new URL(`${backendUrl}/products`);
    if(queryParams){
        Object.entries(queryParams).forEach(([key,value])=>{
            url.searchParams.append(key,String(value));
        });
    }
    const response=await fetch(url.toString(),{
        credentials:"include"
    });
    
    if(!response.ok){
        throw new Error('Failed to fetch products');
    }
    return response.json();
}


export async function createProduct(data:CreateProductInput){
    const backendUrl=process.env.NEXT_PUBLIC_BACKEND_URL;
    const response=await fetch(`${backendUrl}/products`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        credentials:"include",
        body:JSON.stringify(data),
    });
    if(!response.ok){
        throw new Error('Failed to create product');
    }
    return response.json();
}


export async function updateProduct(productId:string,data:UpdateProductInput){
    const backendUrl=process.env.NEXT_PUBLIC_BACKEND_URL;
    const response=await fetch(`${backendUrl}/admin/products/${productId}`,{
        method:'PUT',
        headers:{
            'Content-Type':'application/json',
        },
        credentials:"include",
        body:JSON.stringify(data),
    });
    if(!response.ok){
        throw new Error('Failed to update product');
    }
    return response.json();
}

export async function getProductById(productId:string){
    const backendUrl=process.env.NEXT_PUBLIC_BACKEND_URL;
    const response=await fetch(`${backendUrl}/admin/products/${productId}`,{
        credentials:"include",
    });
    if(!response.ok){
        throw new Error('Failed to fetch product');
    }
    return response.json();
}