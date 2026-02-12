"use client";

import { useAdminCreateProduct } from "@/features/admin/product/hooks";
import { useCategories } from "@/features/admin/category/hooks";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import PageHeader from "@/components/admin/PageHeader";
import { createProductSchema } from "@/features/admin/product/schema";
import { CreateProductInput } from "@/features/admin/product/types";


export default function AddProductsPage() {
  const { mutate, isPending, isError, error } = useAdminCreateProduct();
  const { data: categoriesData, isLoading: isLoadingCats } = useCategories();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateProductInput>({
    resolver: zodResolver(createProductSchema),
  });

  const onSubmit = (data: CreateProductInput) => {
    mutate(data);
  };

  return (
    <div>
      {/* Dynamic Header */}
      <PageHeader
        title="Add New Product"
        subtitle="Create a new handcrafted item for your collection"
      />

      {/* Content Area */}
      <div className="p-8">
        <div className="max-w-4xl bg-white rounded-xl border border-gray-200 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                {...register("categoryId")}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm bg-white"
                disabled={isLoadingCats}
              >
                <option value="">Select a category</option>
                {categoriesData?.categories?.map((cat:{ id: string; name: string,slug:string }) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.slug}
                  </option>
                ))}
              </select>
              {errors.categoryId && (
                <p className="text-red-600 text-xs mt-1.5">{errors.categoryId.message}</p>
              )}
            </div>

            {/* Name & Slug */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("name")}
                  placeholder="e.g. Lavender Dream Blanket"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm"
                />
                {errors.name && (
                  <p className="text-red-600 text-xs mt-1.5">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  URL Slug <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("slug")}
                  placeholder="e.g. lavender-dream-blanket"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm"
                />
                {errors.slug && (
                  <p className="text-red-600 text-xs mt-1.5">{errors.slug.message}</p>
                )}
              </div>
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Price (in cents) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                {...register("price", { valueAsNumber: true })}
                placeholder="2999"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm"
              />
              <p className="text-xs text-gray-500 mt-1.5">
                Enter price in cents (e.g., 2999 = $29.99)
              </p>
              {errors.price && (
                <p className="text-red-600 text-xs mt-1.5">{errors.price.message}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                {...register("description")}
                placeholder="Describe your handcrafted product..."
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none text-sm"
                rows={5}
              />
              {errors.description && (
                <p className="text-red-600 text-xs mt-1.5">{errors.description.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isPending}
                className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm"
              >
                {isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Creating Product...
                  </span>
                ) : (
                  "Create Product"
                )}
              </button>
            </div>

            {/* Error */}
            {isError && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                <p className="font-semibold mb-1">Error Creating Product</p>
                <p>{error?.message || "An unexpected error occurred"}</p>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}