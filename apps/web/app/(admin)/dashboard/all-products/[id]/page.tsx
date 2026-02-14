"use client";

import React, { use } from "react";
import { useAdminProduct } from "@/features/admin/product/hooks";
import EditProductForm from "./EditProductForm";
import { Loader2 } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function EditProductPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const productId = resolvedParams.id;

  const { data, isLoading, isError, error } = useAdminProduct(productId);

  if (!productId) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-8">
        <div className="max-w-md bg-white rounded-3xl border-2 border-red-200 p-12 text-center shadow-lg">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-serif font-bold text-red-600 mb-2">Invalid Product ID</h2>
          <p className="text-[#8C7E6A]">The product ID is missing or invalid.</p>
          <button
            onClick={() => window.history.back()}
            className="mt-6 px-6 py-3 bg-[#F9F7F2] hover:bg-[#E8E2D9] rounded-xl font-bold text-[#2C362B] transition-all"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-[#7C9070] animate-spin mb-4" />
        <p className="text-[#8C7E6A] font-medium italic text-lg">Loading product details...</p>
      </div>
    );
  }

  if (isError || !data?.product) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-8">
        <div className="max-w-2xl bg-white rounded-3xl border-2 border-red-200 p-12 text-center shadow-lg">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-3xl font-serif font-bold text-red-600 mb-3">Product Not Found</h2>
          <p className="text-[#8C7E6A] text-lg mb-2">
            {error?.message || "We couldn't find the product you're looking for."}
          </p>
          <p className="text-sm text-[#8C7E6A] mb-6">It may have been deleted or moved.</p>
          <button
            onClick={() => window.history.back()}
            className="px-8 py-3 bg-[#D1A084] text-white font-bold rounded-xl hover:bg-[#C28E72] transition-all shadow-md"
          >
            ← Go Back
          </button>
        </div>
      </div>
    );
  }

  return <EditProductForm initialData={data.product} />;
}