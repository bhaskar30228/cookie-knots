"use client";

import { useAdminCreateProduct } from "@/features/admin/product/hooks";
// Use a hook to fetch categories (you'll need to create this)
import { useCategories } from "@/features/admin/category/hooks";
import { createProductSchema, CreateProductInput } from "@practice/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export default function AddProductsPage() {
  const { mutate, isPending, isError, error } = useAdminCreateProduct();
  // Fetch categories to populate the dropdown
  const { data: categoriesData, isLoading: isLoadingCats } = useCategories();

  

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateProductInput>({
    // Make sure this matches your shared schema export
    resolver: zodResolver(createProductSchema.body), 
  });

  const onSubmit = (data: CreateProductInput) => {
    // Ensure images array is correctly formatted or undefined
    const images = data.images?.[0]?.url 
      ? data.images 
      : [];

    mutate({ ...data, images });
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold">Add Products</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
        
        {/* Category Selection - CRITICAL FIX */}
        <div>
          <label className="block mb-1 font-semibold">Category</label>
          <select
            {...register("categoryId")}
            className="w-full p-2 border rounded bg-white"
            disabled={isLoadingCats}
          >
            <option value="">Select a category</option>
            {categoriesData?.categories?.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.categoryId && (
            <p className="text-red-500 text-sm">{errors.categoryId.message}</p>
          )}
        </div>

        {/* Name */}
        <div>
          <label className="block mb-1 font-semibold">Product Name</label>
          <input
            {...register("name")}
            placeholder="e.g. Choco Knot"
            className="w-full p-2 border rounded"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
        </div>

        {/* Slug */}
        <div>
          <label className="block mb-1 font-semibold">Slug</label>
          <input
            {...register("slug")}
            placeholder="e.g. choco-knot"
            className="w-full p-2 border rounded"
          />
          {errors.slug && (
            <p className="text-red-500 text-sm">{errors.slug.message}</p>
          )}
        </div>

        {/* Price */}
        <div>
          <label className="block mb-1 font-semibold">Price (in cents)</label>
          <input
            type="number"
            {...register("price", { valueAsNumber: true })}
            className="w-full p-2 border rounded"
          />
          {errors.price && (
            <p className="text-red-500 text-sm">{errors.price.message}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block mb-1 font-semibold">Description</label>
          <textarea
            {...register("description")}
            className="w-full p-2 border rounded h-32"
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
        </div>

        {/* Image URL */}
        <div>
          <label className="block mb-1 font-semibold">Image URL</label>
          <input
            {...register("images.0.url")}
            placeholder="https://example.com/image.png"
            className="w-full p-2 border rounded"
          />
          {errors.images?.[0]?.url && (
            <p className="text-red-500 text-sm">{errors.images[0].url.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full px-4 py-3 bg-orange-600 text-white font-bold rounded hover:bg-orange-700 disabled:bg-gray-400 transition-colors"
        >
          {isPending ? "Saving Product..." : "Create Product"}
        </button>

        {isError && (
          <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded mt-4">
            {error?.message || "An unexpected error occurred"}
          </div>
        )}
      </form>
    </div>
  );
}