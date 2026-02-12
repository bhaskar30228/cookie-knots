"use client";

import React, { use } from "react";
import { useAdminProduct } from "@/features/admin/product/hooks";
import EditProductForm from "./EditProductForm";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function EditProductPage({ params }: PageProps) {
  // Correctly unwrapping the params promise for Next.js 15
  const resolvedParams = use(params);
  const productId = resolvedParams.id;

  const { data, isLoading, isError, error } = useAdminProduct(productId);

  console.log(data,"agagagagagag")

  if (!productId) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-500 font-bold">Invalid Product ID.</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-[#FDFBF7]">
        <div className="w-8 h-8 border-4 border-[#7C9070] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-[#8C7E6A] font-medium italic">Loading product details...</p>
      </div>
    );
  }

  if (isError || !data?.product) {
    return (
      <div className="p-12 max-w-2xl mx-auto bg-white rounded-3xl border border-red-100 text-center">
        <h2 className="text-2xl font-serif font-bold text-red-600 mb-2">Oops!</h2>
        <p className="text-gray-600">{error?.message || "We couldn't find the product you're looking for."}</p>
        <button 
          onClick={() => window.history.back()}
          className="mt-6 px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm font-bold transition-all"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] p-8 md:p-12">
      <EditProductForm initialData={data.product} />
    </div>
  );
}