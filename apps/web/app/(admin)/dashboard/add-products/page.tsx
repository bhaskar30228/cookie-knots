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
    <div className="min-h-screen bg-[#FDFBF7]">
      <PageHeader
        title="Add New Product"
        subtitle="Create a new handcrafted item for your collection"
        icon="🧶"
      />

      <main className="max-w-[1600px] mx-auto px-8 md:px-12 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl border border-[#E8E2D9] p-8 md:p-12 shadow-sm">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Category */}
              <div>
                <label className="block text-sm font-bold text-[#2C362B] mb-3 uppercase tracking-wider">
                  Category <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    {...register("categoryId")}
                    className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#7C9070] focus:ring-4 focus:ring-[#7C9070]/10 outline-none transition-all appearance-none cursor-pointer text-[#2C362B] font-medium"
                    disabled={isLoadingCats}
                  >
                    <option value="">Select a category</option>
                    {categoriesData?.categories?.map((cat: { id: string; name: string; slug: string }) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#8C7E6A]">
                    ▼
                  </div>
                </div>
                {errors.categoryId && (
                  <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                    <span>⚠️</span> {errors.categoryId.message}
                  </p>
                )}
              </div>

              {/* Name & Slug */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-[#2C362B] mb-3 uppercase tracking-wider">
                    Product Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("name")}
                    placeholder="e.g. Lavender Dream Blanket"
                    className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#7C9070] focus:ring-4 focus:ring-[#7C9070]/10 outline-none transition-all text-[#2C362B]"
                  />
                  {errors.name && (
                    <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                      <span>⚠️</span> {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#2C362B] mb-3 uppercase tracking-wider">
                    URL Slug <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("slug")}
                    placeholder="e.g. lavender-dream-blanket"
                    className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#7C9070] focus:ring-4 focus:ring-[#7C9070]/10 outline-none transition-all text-[#2C362B]"
                  />
                  {errors.slug && (
                    <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                      <span>⚠️</span> {errors.slug.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-bold text-[#2C362B] mb-3 uppercase tracking-wider">
                  Price (in cents) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  {...register("price", { valueAsNumber: true })}
                  placeholder="2999"
                  className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#7C9070] focus:ring-4 focus:ring-[#7C9070]/10 outline-none transition-all text-[#2C362B]"
                />
                <p className="text-sm text-[#8C7E6A] mt-2">
                  Enter price in cents (e.g., 2999 = ₹29.99)
                </p>
                {errors.price && (
                  <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                    <span>⚠️</span> {errors.price.message}
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-bold text-[#2C362B] mb-3 uppercase tracking-wider">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  {...register("description")}
                  placeholder="Describe your handcrafted product..."
                  className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#7C9070] focus:ring-4 focus:ring-[#7C9070]/10 outline-none transition-all resize-none text-[#2C362B]"
                  rows={6}
                />
                {errors.description && (
                  <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                    <span>⚠️</span> {errors.description.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isPending}
                className="w-full px-8 py-5 bg-gradient-to-br from-[#D1A084] to-[#C28E72] text-white font-bold rounded-2xl hover:shadow-2xl hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all shadow-lg text-lg"
              >
                {isPending ? (
                  <span className="flex items-center justify-center gap-3">
                    <span className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                    Creating Product...
                  </span>
                ) : (
                  "Create Product"
                )}
              </button>

              {/* Error */}
              {isError && (
                <div className="p-5 bg-red-50 border-2 border-red-200 text-red-700 rounded-2xl">
                  <p className="font-bold mb-1">Error Creating Product</p>
                  <p className="text-sm">{error?.message || "An unexpected error occurred"}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}