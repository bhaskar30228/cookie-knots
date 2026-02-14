"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAdminUpdateProduct } from "@/features/admin/product/hooks";
import { UpdateProductInput } from "@/features/admin/product/types";
import { updateProductSchema } from "@/features/admin/product/schema";
import PageHeader from "@/components/admin/PageHeader";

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
    <div className="min-h-screen bg-[#FDFBF7]">
      <PageHeader
        title="Edit Product"
        subtitle="Update product details and settings"
        icon="✏️"
      />

      <main className="max-w-[1600px] mx-auto px-8 md:px-12 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl border border-[#E8E2D9] p-8 md:p-12 shadow-sm">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Product Name */}
              <div>
                <label className="block text-sm font-bold text-[#2C362B] mb-3 uppercase tracking-wider">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("name")}
                  className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#7C9070] focus:ring-4 focus:ring-[#7C9070]/10 outline-none transition-all text-[#2C362B]"
                />
                {errors.name && (
                  <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                    <span>⚠️</span> {errors.name.message}
                  </p>
                )}
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-bold text-[#2C362B] mb-3 uppercase tracking-wider">
                  Price (in cents) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#8C7E6A] font-bold">
                    ₹
                  </span>
                  <input
                    type="number"
                    {...register("price", { valueAsNumber: true })}
                    className="w-full pl-12 pr-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#7C9070] focus:ring-4 focus:ring-[#7C9070]/10 outline-none transition-all text-[#2C362B]"
                  />
                </div>
                <p className="text-sm text-[#8C7E6A] mt-2">
                  Current: ₹{(initialData.price / 100).toFixed(2)}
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
                  className="w-full px-5 py-4 border-2 border-[#E8E2D9] rounded-2xl bg-white focus:border-[#7C9070] focus:ring-4 focus:ring-[#7C9070]/10 outline-none transition-all resize-none text-[#2C362B]"
                  rows={6}
                />
                {errors.description && (
                  <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                    <span>⚠️</span> {errors.description.message}
                  </p>
                )}
              </div>

              {/* Active Toggle */}
              <div className="flex items-center gap-5 p-6 bg-gradient-to-br from-[#F0F4EE] to-[#FDF3EE] rounded-2xl border-2 border-[#E8E2D9]">
                <input
                  type="checkbox"
                  id="isActive"
                  {...register("isActive")}
                  className="w-6 h-6 accent-[#7C9070] cursor-pointer rounded"
                />
                <label htmlFor="isActive" className="cursor-pointer flex-1">
                  <div className="font-bold text-[#2C362B] text-lg">Product is Active</div>
                  <div className="text-sm text-[#8C7E6A] mt-1">
                    When active, this product will be visible to customers
                  </div>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => window.history.back()}
                  className="flex-1 px-8 py-5 border-2 border-[#E8E2D9] text-[#2C362B] font-bold rounded-2xl hover:bg-[#F9F7F2] transition-all text-lg"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isPending}
                  className="flex-1 px-8 py-5 bg-gradient-to-br from-[#7C9070] to-[#6A7F5F] text-white font-bold rounded-2xl hover:shadow-2xl hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all shadow-lg text-lg"
                >
                  {isPending ? (
                    <span className="flex items-center justify-center gap-3">
                      <span className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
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
                <div className="p-5 bg-red-50 border-2 border-red-200 text-red-700 rounded-2xl">
                  <p className="font-bold mb-1">Error Updating Product</p>
                  <p className="text-sm">{mutateError?.message || "Failed to update product."}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}