"use client";

import { useAdminCreateProduct } from "@/features/admin/product/hooks";
import { createProductSchema, CreateProductInput } from "@practice/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
export default function AddProductsPage() {
  const { mutate, isPending, isError, error } = useAdminCreateProduct();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateProductInput>({
    resolver: zodResolver(createProductSchema.body),
  });

  const onSubmit = (data: CreateProductInput) => {
    // normalize images
    const images = data.images?.length
      ? data.images
      : undefined;

    mutate({ ...data, images });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Add Products</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
        {/* Name */}
        <div>
          <label className="block mb-1">Product Name</label>
          <input
            {...register("name")}
            className="w-full p-2 border rounded"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
        </div>

        {/* Slug */}
        <div>
          <label className="block mb-1">Slug</label>
          <input
            {...register("slug")}
            className="w-full p-2 border rounded"
          />
          {errors.slug && (
            <p className="text-red-500 text-sm">{errors.slug.message}</p>
          )}
        </div>

        {/* Price */}
        <div>
          <label className="block mb-1">Price</label>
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
          <label className="block mb-1">Description</label>
          <textarea
            {...register("description")}
            className="w-full p-2 border rounded"
          />
          {errors.description && (
            <p className="text-red-500 text-sm">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Image URL */}
        <div>
          <label className="block mb-1">Image URL</label>
          <input
            {...register("images.0.url")}
            className="w-full p-2 border rounded"
          />
          {errors.images?.[0]?.url && (
            <p className="text-red-500 text-sm">
              {errors.images[0].url.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          {isPending ? "Adding Product..." : "Add Product"}
        </button>

        {isError && (
          <p className="text-red-500 mt-4">
            {error?.message}
          </p>
        )}
      </form>
    </div>
  );
}
