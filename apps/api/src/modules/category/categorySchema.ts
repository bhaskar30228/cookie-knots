import { z } from 'zod';

// 1. Create Category Schema
export const createCategorySchema = {
  body: z.object({
    name: z.string().min(1, "Category name is required"),
    slug: z.string().min(1, "Slug is required"),
    isActive: z.boolean().optional().default(true),
  }),
};

// 2. Get All Categories Query Schema (Pagination & Filtering)
export const categoryQuerySchema = {
  querystring: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
    isActive: z.coerce.boolean().optional(),
  }),
};

// 3. Individual Category Response Object
export const CategoryResponseSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  slug: z.string(),
  isActive: z.boolean(),
  createdAt: z.coerce.string(),
});

// 4. Combined Response Schemas
export const GetAllCategoriesResponseSchema = z.object({
  categories: z.array(CategoryResponseSchema),
  total: z.number().optional(),
});

export const CreateCategoryResponseSchema = z.object({
  category: CategoryResponseSchema,
  message: z.string(),
});

// TypeScript Types derived from schemas
export type CreateCategoryInput = z.infer<typeof createCategorySchema.body>;
export type CategoryQueryInput = z.infer<typeof categoryQuerySchema.querystring>;