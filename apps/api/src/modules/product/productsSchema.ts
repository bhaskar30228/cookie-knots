import { z } from 'zod';

export const createProductSchema = {
  body: z.object({
    name: z.string().min(1, "Name is required"),
    slug: z.string().min(1, "Slug is required"),
    description: z.string().min(1, "Description is required"),
    price: z.number().int().positive("Price must be a positive integer"),
    // This was the missing field causing your Prisma error
    categoryId: z.string().uuid("Invalid Category ID format"), 
    images: z.array(
      z.object({
        url: z.string().url("Invalid image URL"),
        altText: z.string().optional(),
        order: z.number().int().optional(),
      })
    ).optional(),
  }),
};

export const updateProductSchema = {
  body: z.object({
    name: z.string().optional(),
    description: z.string().optional(),
    price: z.number().int().positive().optional(),
    isActive: z.boolean().optional(),
    categoryId: z.string().uuid().optional(),
  }),
  params: z.object({
    id: z.string().uuid(),
  }),
};

export const productQuerySchema = {
  querystring: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(10),
    isActive: z.coerce.boolean().optional(),
    categoryId: z.string().uuid().optional(),
  }),
};

export const getProductByIdSchema = {
  params: z.object({
    id: z.string().uuid(),
  }),
};

export const ImageResponseSchema = z.object({
  id: z.string(),
  url: z.string().url(),
  altText: z.string().nullable().optional(),
  productId: z.string(),
});

// Response Schemas
export const ProductResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  price: z.number(),
  isActive: z.boolean(),
  categoryId: z.string(), // Added to match your Prisma model
  createdAt: z.coerce.string(), // Use coerce to handle Date objects
  updatedAt: z.coerce.string(),
  images: z.array(ImageResponseSchema),
  
});

export const GetProductsResponseSchema = z.object({
  products: z.array(ProductResponseSchema),
});

export const GetProductByIdResponseSchema = z.object({
  product: ProductResponseSchema,
});

export const CreateProductResponseSchema = z.object({
  product: ProductResponseSchema,
  message: z.string(),
});

export const UpdateProductResponseSchema = z.object({
  updatedProduct: ProductResponseSchema,
});

// Types
export type UpdateProductParams = {
  id: string;
};

export type CreateProductInput = z.infer<typeof createProductSchema.body>;
export type UpdateProductInput = z.infer<typeof updateProductSchema.body>;
export type ProductQueryInput = z.infer<typeof productQuerySchema.querystring>;