import { z } from 'zod';

// 1. Form Validation for Creating a Category
export const createCategorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z.string().min(1, "Slug is required"),
  isActive: z.boolean().default(true),
});

// 2. State Validation for Category Lists (Filtering)
export const categoryQuerySchema = z.object({
  // Use coerce to handle URL search params (which are always strings)
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  isActive: z.coerce.boolean().optional(),
});

// 3. The Category Object (for Typing Data from API)
export const CategorySchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  slug: z.string(),
  isActive: z.boolean(),
  createdAt: z.string(), // On frontend, we usually treat dates as strings
});

// Types for your React Components
export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type CategoryQueryInput = z.infer<typeof categoryQuerySchema>;
export type Category = z.infer<typeof CategorySchema>;