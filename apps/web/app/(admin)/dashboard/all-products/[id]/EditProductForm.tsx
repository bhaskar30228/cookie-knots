"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAdminUpdateProduct } from "@/features/admin/product/hooks"; // Ensure using the admin hook
import { UpdateProductInput } from "@/features/admin/product/types";
import { updateProductSchema } from "@/features/admin/product/schema";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  isActive: boolean;
  categoryId?: string;
}

interface EditProductProps {
  initialData: Product;
}

export default function EditProductForm({ initialData }: EditProductProps) {
  // Use the admin update hook you defined in your hooks file
  const { mutate, isPending, isError: isMutateError, error: mutateError } = useAdminUpdateProduct();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateProductInput>({
    resolver: zodResolver(updateProductSchema),
    defaultValues: {
      name: initialData.name,
      description: initialData.description,
      price: initialData.price,
      isActive: initialData.isActive,
    },
  });

  const onSubmit = (data: UpdateProductInput) => {
    mutate({ id: initialData.id, data });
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
            <div className="w-12 h-12 bg-gradient-to-br from-[#9CAF88] to-[#D4896C] rounded-xl flex items-center justify-center text-2xl shadow-md">
              ✏️
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[#3A3A3A]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Edit Product
              </h1>
              <p className="text-sm text-[#3A3A3A]/60" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Update product details and settings
              </p>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#3A3A3A]/10 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            {/* Product Name */}
            <div>
              <label className="block text-sm font-semibold text-[#3A3A3A] mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Product Name *
              </label>
              <input
                {...register("name")}
                className="w-full px-4 py-3 border border-[#3A3A3A]/20 rounded-xl bg-[#FFF8F0]/30 focus:bg-white focus:border-[#9CAF88] focus:ring-2 focus:ring-[#9CAF88]/20 outline-none transition-all"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                  <span>⚠️</span> {errors.name.message}
                </p>
              )}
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
                  className="w-full pl-10 pr-4 py-3 border border-[#3A3A3A]/20 rounded-xl bg-[#FFF8F0]/30 focus:bg-white focus:border-[#9CAF88] focus:ring-2 focus:ring-[#9CAF88]/20 outline-none transition-all"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                />
              </div>
              <p className="text-xs text-[#3A3A3A]/50 mt-1.5">
                Current: ₹{(initialData.price / 100).toFixed(2)}
              </p>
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
                className="w-full px-4 py-3 border border-[#3A3A3A]/20 rounded-xl bg-[#FFF8F0]/30 focus:bg-white focus:border-[#9CAF88] focus:ring-2 focus:ring-[#9CAF88]/20 outline-none transition-all resize-none"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
                rows={5}
              />
              {errors.description && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                  <span>⚠️</span> {errors.description.message}
                </p>
              )}
            </div>

            {/* Active Toggle */}
            <div className="flex items-center gap-4 p-4 bg-gradient-to-br from-[#9CAF88]/10 to-[#D4896C]/10 rounded-xl border border-[#9CAF88]/20">
              <input
                type="checkbox"
                id="isActive"
                {...register("isActive")}
                className="w-5 h-5 accent-[#9CAF88] cursor-pointer"
              />
              <label htmlFor="isActive" className="cursor-pointer flex-1" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                <div className="font-semibold text-[#3A3A3A]">Product is Active</div>
                <div className="text-xs text-[#3A3A3A]/60 mt-0.5">
                  When active, this product will be visible to customers
                </div>
              </label>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => window.history.back()}
                className="flex-1 px-6 py-4 border-2 border-[#3A3A3A]/20 text-[#3A3A3A] font-bold rounded-xl hover:bg-[#FFF8F0] transition-all"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                Cancel
              </button>
              
              <button
                type="submit"
                disabled={isPending}
                className="flex-1 px-6 py-4 bg-gradient-to-br from-[#9CAF88] to-[#D4896C] text-white font-bold rounded-xl hover:shadow-lg hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                {isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Saving...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <span>💾</span>
                    Update Product
                  </span>
                )}
              </button>
            </div>

            {/* Error Message */}
            {isMutateError && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-start gap-3">
                <span className="text-xl">⚠️</span>
                <div>
                  <p className="font-semibold mb-1">Error Updating Product</p>
                  <p className="text-sm">{mutateError?.message || "Failed to update product."}</p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
}