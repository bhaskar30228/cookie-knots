"use client"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CategoryQueryInput, CreateCategoryInput } from "./schema";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/features/auth/error";
import { createCategory } from "./api";

export function useCategories(queryParams?:CategoryQueryInput) {
  return useQuery({
    queryKey: ["categories",queryParams],
    queryFn: async () => {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/admin/category`,{
        credentials:"include"
      });
      if (!response.ok) throw new Error("Failed to fetch categories");
      return response.json();
    },
  });
}

export function useCreateCategory(){
  const queryClient=useQueryClient();
  return useMutation({
    mutationFn:(data:CreateCategoryInput)=>createCategory(data),
    onSuccess: (data) => {
            toast.success(data.message)
            queryClient.invalidateQueries({queryKey: ['admin-products']});
        },
        onError:(error)=>{
            toast.error(getErrorMessage(error))
        }
  })
}