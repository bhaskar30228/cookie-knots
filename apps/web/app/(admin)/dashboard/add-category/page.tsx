"use client";

import { useCreateCategory } from "@/features/admin/category/hooks";
import { CreateCategoryInput, createCategorySchema } from "@/features/admin/category/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import PageHeader from "@/components/admin/PageHeader";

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
    <div className="min-h-screen bg-[#FDFBF7]">
      <PageHeader
        title="Add New Category"
        subtitle="Create a new category to organize your products"
        icon="📁"
      />

      <main className="max-w-[1600px] mx-auto px-8 md:px-12 py-8 md:py-12">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl border border-[#E8E2D9] p-8 md:p-12 shadow-sm">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Category Name */}
              <div>
                <label className="block text-sm font-bold text-[#2C362B] mb-3 uppercase tracking-wider">
                  Category Name <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("name")}
                  placeholder="e.g. Blankets, Scarves, Toys"
                  className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#7C9070] focus:ring-4 focus:ring-[#7C9070]/10 outline-none transition-all text-[#2C362B]"
                />
                {errors.name && (
                  <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                    <span>⚠️</span> {errors.name.message}
                  </p>
                )}
              </div>

              {/* Slug */}
              <div>
                <label className="block text-sm font-bold text-[#2C362B] mb-3 uppercase tracking-wider">
                  URL Slug <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("slug")}
                  placeholder="e.g. blankets, scarves, toys"
                  className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#7C9070] focus:ring-4 focus:ring-[#7C9070]/10 outline-none transition-all text-[#2C362B]"
                />
                <p className="text-sm text-[#8C7E6A] mt-2">
                  Used in URLs (lowercase, no spaces, use hyphens)
                </p>
                {errors.slug && (
                  <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                    <span>⚠️</span> {errors.slug.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isPending}
                className="w-full px-8 py-5 bg-gradient-to-br from-[#7C9070] to-[#6A7F5F] text-white font-bold rounded-2xl hover:shadow-2xl hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all shadow-lg text-lg"
              >
                {isPending ? (
                  <span className="flex items-center justify-center gap-3">
                    <span className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                    Creating Category...
                  </span>
                ) : (
                  "Create Category"
                )}
              </button>

              {/* Error Message */}
              {isError && (
                <div className="p-5 bg-red-50 border-2 border-red-200 text-red-700 rounded-2xl">
                  <p className="font-bold mb-1">Error Creating Category</p>
                  <p className="text-sm">{error?.message || "An unexpected error occurred"}</p>
                </div>
              )}
            </form>
          </div>

          {/* Helper Info Card */}
          <div className="mt-8 bg-white rounded-3xl border border-[#E8E2D9] p-8 shadow-sm">
            <h3 className="font-bold text-[#2C362B] mb-4 text-lg flex items-center gap-2">
              <span>💡</span> Category Tips
            </h3>
            <ul className="space-y-3 text-[#8C7E6A]">
              <li className="flex items-start gap-3">
                <span className="text-[#7C9070] text-lg">•</span>
                <span>Use clear, descriptive names that customers will understand</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#7C9070] text-lg">•</span>
                <span>Keep category names short and memorable</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#7C9070] text-lg">•</span>
                <span>Slugs should be lowercase with hyphens (e.g., "baby-clothes")</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}