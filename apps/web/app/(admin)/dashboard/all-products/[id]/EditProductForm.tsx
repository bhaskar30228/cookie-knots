// app/(admin)/dashboard/all-products/[id]/EditProductForm.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUpdateProduct } from "@/features/product/hooks";
import { UpdateProductInput, updateProductSchema } from "@practice/schemas";

interface EditProductProps {
  // initialData is now guaranteed to exist by the parent guard
  initialData: any; 
}

export default function EditProductForm({ initialData }: EditProductProps) {
  const { mutate, isPending, isError: isMutateError, error: mutateError } = useUpdateProduct();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateProductInput>({
    resolver: zodResolver(updateProductSchema.body),
    defaultValues: {
      name: initialData.name,
      description: initialData.description,
      price: initialData.price,
      isActive: initialData.isActive,
    },
  });

  const onSubmit = (data: UpdateProductInput) => {
    // Passes the UUID from initialData and the new form values
    mutate({ id: initialData.id, data });
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Edit Product</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Name Field */}
        <div>
          <label className="block text-sm font-semibold mb-1">Product Name</label>
          <input
            {...register("name")}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        {/* Price Field */}
        <div>
          <label className="block text-sm font-semibold mb-1">Price</label>
          <input
            type="number"
            {...register("price", { valueAsNumber: true })}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
        </div>

        {/* Description Field */}
        <div>
          <label className="block text-sm font-semibold mb-1">Description</label>
          <textarea
            {...register("description")}
            className="w-full p-2 border rounded h-32 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
        </div>

        {/* Active Toggle */}
        <div className="flex items-center gap-3 p-2 bg-gray-50 rounded">
          <input
            type="checkbox"
            id="isActive"
            {...register("isActive")}
            className="w-4 h-4 accent-blue-600"
          />
          <label htmlFor="isActive" className="text-sm font-medium cursor-pointer">
            Product is active and visible
          </label>
        </div>

        {/* Action Button */}
        <button
          type="submit"
          disabled={isPending}
          className="w-full py-3 bg-blue-600 text-white font-bold rounded hover:bg-blue-700 transition-colors disabled:bg-blue-300"
        >
          {isPending ? "Saving Changes..." : "Update Product"}
        </button>

        {isMutateError && (
          <p className="p-3 bg-red-50 text-red-600 rounded text-sm border border-red-200">
            {mutateError?.message || "Failed to update product."}
          </p>
        )}
      </form>
    </div>
  );
}