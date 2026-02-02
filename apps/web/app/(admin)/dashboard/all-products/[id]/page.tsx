// app/(admin)/dashboard/all-products/[id]/page.tsx
"use client";

import React from "react"; // Required for React.use()
import { useAdminProduct } from "@/features/admin/product/hooks";
import EditProductForm from "./EditProductForm";

interface PageProps {
  params: Promise<{ id: string }> | { id: string };
}

export default function EditProductPage({ params }: PageProps) {
  // Unwrapping params if they are a promise (standard in Next.js 15)
  const resolvedParams = React.use ? React.use(params as Promise<{id: string}>) : (params as {id: string});
  const productId = resolvedParams?.id;
  console.log(productId,"agagagagagv")
  // Use the hook with the resolved ID
  const { data, isLoading, isError, error } = useAdminProduct(productId);

  // 1. Guard for missing ID (prevents hook from running with undefined)
  if (!productId) {
    return <div className="p-6">Invalid Product ID.</div>;
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg animate-pulse">Loading product details...</p>
      </div>
    );
  }

  if (isError || !data?.product) {
    return (
      <div className="p-6 text-red-600">
        <h2 className="text-xl font-bold">Error</h2>
        <p>{error?.message || "Product not found."}</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <EditProductForm initialData={data.product} />
    </div>
  );
}