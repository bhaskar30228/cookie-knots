"use client";

import { useMutation,useQuery,useQueryClient } from "@tanstack/react-query";
import { createProduct,fetchProducts,getProductById,updateProduct } from "./api";
import { CreateProductInput, UpdateProductInput,ProductQueryInput } from "./types";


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
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['admin-products']});
        },
    });
}

export function useAdminUpdateProduct() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (params:{id:string,data:UpdateProductInput}) => updateProduct(params.id,params.data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['admin-products']});
        },
    });
}

export function useAdminProduct(productId:string) {
    return useQuery({
        queryKey: ['admin-product', productId],
        queryFn: () => getProductById(productId),
    });
}