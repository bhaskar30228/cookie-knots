"use client";

import { useMutation,useQuery,useQueryClient } from "@tanstack/react-query";
import { createProduct,fetchProducts,getProductById,updateProduct } from "./api";
import { CreateProductInput, UpdateProductInput,ProductQueryInput } from "./types";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/features/auth/error";


export function useAdminProducts(queryParams?:ProductQueryInput) {
    return useQuery({
        queryKey: ['admin-products',queryParams],
        queryFn: () => fetchProducts(queryParams),
    });
}

export function useAdminCreateProduct() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data:CreateProductInput) => createProduct(data),
        onSuccess: (data) => {
            toast.success(data.message)
            queryClient.invalidateQueries({queryKey: ['admin-products']});
        },
        onError:(error)=>{
            toast.error(getErrorMessage(error))
        }
    });
}

export function useAdminUpdateProduct() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (params:{id:string,data:UpdateProductInput}) => updateProduct(params.id,params.data),
        onSuccess: (data) => {
             toast.success(data.message)
            queryClient.invalidateQueries({queryKey: ['admin-products']});
        },
        onError:(error)=>{
            toast.error(getErrorMessage(error))
        }
    });
}

export function useAdminProduct(productId:string) {
    return useQuery({
        queryKey: ['admin-product', productId],
        queryFn: () => getProductById(productId),
    });
}