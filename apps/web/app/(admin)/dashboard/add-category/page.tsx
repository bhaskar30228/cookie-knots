"use client";

import { useCreateCategory } from "@/features/admin/category/hooks";
import { CreateCategoryInput, createCategorySchema } from "@/features/admin/category/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export default function AddCategory() {
  const { mutate, isPending, isError, error } = useCreateCategory();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateCategoryInput>({
    resolver: zodResolver(createCategorySchema),
  });

  const onSubmit = (data: CreateCategoryInput) => {
    mutate({ ...data });
  };

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Quicksand:wght@400;500;600&display=swap');
      `}</style>

      <div className="max-w-3xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#9CAF88] to-[#D4896C] rounded-xl flex items-center justify-center text-2xl shadow-md">
              📁
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[#3A3A3A]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Add New Category
              </h1>
              <p className="text-sm text-[#3A3A3A]/60" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Create a new category to organize your products
              </p>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#3A3A3A]/10 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Category Name */}
            <div>
              <label className="block text-sm font-semibold text-[#3A3A3A] mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Category Name *
              </label>
              <input
                {...register("name")}
                placeholder="e.g. Blankets, Scarves, Toys"
                className="w-full px-4 py-3 border border-[#3A3A3A]/20 rounded-xl bg-[#FFF8F0]/30 focus:bg-white focus:border-[#9CAF88] focus:ring-2 focus:ring-[#9CAF88]/20 outline-none transition-all"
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
                placeholder="e.g. blankets, scarves, toys"
                className="w-full px-4 py-3 border border-[#3A3A3A]/20 rounded-xl bg-[#FFF8F0]/30 focus:bg-white focus:border-[#9CAF88] focus:ring-2 focus:ring-[#9CAF88]/20 outline-none transition-all"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              />
              <p className="text-xs text-[#3A3A3A]/50 mt-1.5">
                Used in URLs (lowercase, no spaces, use hyphens)
              </p>
              {errors.slug && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                  <span>⚠️</span> {errors.slug.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isPending}
                className="w-full px-6 py-4 bg-gradient-to-br from-[#9CAF88] to-[#D4896C] text-white font-bold rounded-xl hover:shadow-lg hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all shadow-md"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                    Creating Category...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <span>✨</span>
                    Create Category
                  </span>
                )}
              </button>
            </div>

            {/* Error Message */}
            {isError && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-start gap-3">
                <span className="text-xl">⚠️</span>
                <div>
                  <p className="font-semibold mb-1">Error Creating Category</p>
                  <p className="text-sm">{error?.message || "An unexpected error occurred"}</p>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Helper Info Card */}
        <div className="mt-6 bg-gradient-to-br from-[#9CAF88]/10 to-[#D4896C]/10 rounded-xl p-6 border border-[#9CAF88]/20">
          <h3 className="font-semibold text-[#3A3A3A] mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            💡 Category Tips
          </h3>
          <ul className="space-y-2 text-sm text-[#3A3A3A]/70" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            <li className="flex items-start gap-2">
              <span className="text-[#9CAF88] mt-0.5">•</span>
              <span>Use clear, descriptive names that customers will understand</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#9CAF88] mt-0.5">•</span>
              <span>Keep category names short and memorable</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#9CAF88] mt-0.5">•</span>
              <span>Slugs should be lowercase with hyphens (e.g., "baby-clothes")</span>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}