import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z.string().min(1, "Slug is required"),
  description: z.string().min(1, "Description is required"),
  price: z.number().min(1, "Price must be greater than 0"),
  // Added categoryId to match backend requirements
  categoryId: z.string().uuid("Please select a valid category"), 
  images: z.array(
    z.object({
      url: z.string().url("Invalid image URL"),
      altText: z.string().optional(),
      order: z.number().int().optional(),
    })
  ).optional().default([]),
});

export const updateProductSchema = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  price: z.number().positive().optional(),
  isActive: z.boolean().optional(),
  categoryId: z.string().uuid().optional(),
});

export const productQuerySchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(50).default(10),
  isActive: z.boolean().optional(),
  categoryId: z.string().optional(),
});
