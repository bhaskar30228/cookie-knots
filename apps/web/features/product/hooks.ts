"use client";
import { useMutation,useQuery, useQueryClient } from "@tanstack/react-query";
import { createProduct,fetchProducts,getProductById,updateProduct } from "./api";
import { CreateProductInput, UpdateProductInput } from "./types";
import { ProductQueryInput } from "@practice/schemas";

export function useProducts(queryParams:ProductQueryInput) {
    return useQuery({
        queryKey: ['products',queryParams],
        queryFn: () => fetchProducts(queryParams),
    });
}

export function useCreateProduct() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data:CreateProductInput) => createProduct(data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['products']});
        },
    });
}

export function useUpdateProduct() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (params:{id:string,data:UpdateProductInput}) => updateProduct(params.id,params.data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['products']});
        },
    });
}


export function useProduct(productId:string) {
    return useQuery({
        queryKey: ['product', productId],
        queryFn: () => getProductById(productId),
    });
}