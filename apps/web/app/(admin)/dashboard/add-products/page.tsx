"use client";

import { useAdminCreateProduct } from "@/features/admin/product/hooks";
import { useCategories } from "@/features/admin/category/hooks";
import { createProductSchema, CreateProductInput } from "@practice/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export default function AddProductsPage() {
  const { mutate, isPending, isError, error } = useAdminCreateProduct();
  const { data: categoriesData, isLoading: isLoadingCats } = useCategories();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateProductInput>({
    resolver: zodResolver(createProductSchema.body),
  });

  const onSubmit = (data: CreateProductInput) => {
    const images = data.images?.[0]?.url ? data.images : [];
    mutate({ ...data, images });
  };

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Quicksand:wght@400;500;600&display=swap');
      `}</style>

      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#D4896C] to-[#C69C7B] rounded-xl flex items-center justify-center text-2xl shadow-md">
              🧶
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[#3A3A3A]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Add New Product
              </h1>
              <p className="text-sm text-[#3A3A3A]/60" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Create a new handcrafted item for your collection
              </p>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#3A3A3A]/10 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Category Selection */}
            <div>
              <label className="block text-sm font-semibold text-[#3A3A3A] mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Category *
              </label>
              <div className="relative">
                <select
                  {...register("categoryId")}
                  className="w-full px-4 py-3 border border-[#3A3A3A]/20 rounded-xl bg-[#FFF8F0]/30 focus:bg-white focus:border-[#D4896C] focus:ring-2 focus:ring-[#D4896C]/20 outline-none transition-all appearance-none cursor-pointer"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                  disabled={isLoadingCats}
                >
                  <option value="">Select a category</option>
                  {categoriesData?.categories?.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#3A3A3A]/40">
                  ▼
                </div>
              </div>
              {errors.categoryId && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                  <span>⚠️</span> {errors.categoryId.message}
                </p>
              )}
            </div>

            {/* Name & Slug - Two Column Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-[#3A3A3A] mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  Product Name *
                </label>
                <input
                  {...register("name")}
                  placeholder="e.g. Lavender Dream Blanket"
                  className="w-full px-4 py-3 border border-[#3A3A3A]/20 rounded-xl bg-[#FFF8F0]/30 focus:bg-white focus:border-[#D4896C] focus:ring-2 focus:ring-[#D4896C]/20 outline-none transition-all"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <span>⚠️</span> {errors.name.message}
                  </p>
                )}
              </div>

              {/* Slug */}
              <div>
                <label className="block text-sm font-semibold text-[#3A3A3A] mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  URL Slug *
                </label>
                <input
                  {...register("slug")}
                  placeholder="e.g. lavender-dream-blanket"
                  className="w-full px-4 py-3 border border-[#3A3A3A]/20 rounded-xl bg-[#FFF8F0]/30 focus:bg-white focus:border-[#D4896C] focus:ring-2 focus:ring-[#D4896C]/20 outline-none transition-all"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                />
                {errors.slug && (
                  <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <span>⚠️</span> {errors.slug.message}
                  </p>
                )}
              </div>
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-semibold text-[#3A3A3A] mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Price (in cents) *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3A3A3A]/40 font-semibold">
                  ¢
                </span>
                <input
                  type="number"
                  {...register("price", { valueAsNumber: true })}
                  placeholder="2999"
                  className="w-full pl-10 pr-4 py-3 border border-[#3A3A3A]/20 rounded-xl bg-[#FFF8F0]/30 focus:bg-white focus:border-[#D4896C] focus:ring-2 focus:ring-[#D4896C]/20 outline-none transition-all"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                />
              </div>
              <p className="text-xs text-[#3A3A3A]/50 mt-1.5">Enter price in cents (e.g., 2999 = $29.99)</p>
              {errors.price && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                  <span>⚠️</span> {errors.price.message}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-[#3A3A3A] mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Description *
              </label>
              <textarea
                {...register("description")}
                placeholder="Describe your handcrafted product..."
                className="w-full px-4 py-3 border border-[#3A3A3A]/20 rounded-xl bg-[#FFF8F0]/30 focus:bg-white focus:border-[#D4896C] focus:ring-2 focus:ring-[#D4896C]/20 outline-none transition-all resize-none"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
                rows={5}
              />
              {errors.description && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                  <span>⚠️</span> {errors.description.message}
                </p>
              )}
            </div>

            {/* Image URL */}
            <div>
              <label className="block text-sm font-semibold text-[#3A3A3A] mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Image URL (Optional)
              </label>
              <input
                {...register("images.0.url")}
                placeholder="https://example.com/image.png"
                className="w-full px-4 py-3 border border-[#3A3A3A]/20 rounded-xl bg-[#FFF8F0]/30 focus:bg-white focus:border-[#D4896C] focus:ring-2 focus:ring-[#D4896C]/20 outline-none transition-all"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              />
              <p className="text-xs text-[#3A3A3A]/50 mt-1.5">You can upload images later from the Upload Images page</p>
              {errors.images?.[0]?.url && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                  <span>⚠️</span> {errors.images[0].url.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isPending}
                className="w-full px-6 py-4 bg-gradient-to-br from-[#D4896C] to-[#C69C7B] text-white font-bold rounded-xl hover:shadow-lg hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all shadow-md"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                    Creating Product...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <span>✨</span>
                    Create Product
                  </span>
                )}
              </button>
            </div>

            {/* Error Message */}
            {isError && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-start gap-3">
                <span className="text-xl">⚠️</span>
                <div>
                  <p className="font-semibold mb-1">Error Creating Product</p>
                  <p className="text-sm">{error?.message || "An unexpected error occurred"}</p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
}