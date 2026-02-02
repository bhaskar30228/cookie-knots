import { z } from 'zod';

export const createProductSchema = {
  body: z.object({
    name: z.string().min(1),
    slug: z.string().min(1),
    description: z.string().min(1),
    price: z.number().int().positive(),
    images: z.array(
      z.object({
        url: z.string().url(),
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
  }),
};


export const getProductByIdSchema = {
  params: z.object({
    id: z.string().uuid(),
  }),

};


export const ProductResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  price: z.number(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const GetProductsResponseSchema = z.object({
  products: z.array(ProductResponseSchema),
});

// Add this to your schema file
export const GetProductByIdResponseSchema = z.object({
  product: ProductResponseSchema,
});

export const CreateProductResponseSchema = z.object({
  product: ProductResponseSchema,
  message:z.string()
});

export const UpdateProductResponseSchema = z.object({
  updatedProduct: ProductResponseSchema,
});



export type UpdateProductParams = {
    id: string;
};

export type CreateProductInput = z.infer<typeof createProductSchema.body>;

export type UpdateProductInput = z.infer<typeof updateProductSchema.body>;

export type ProductQueryInput = z.infer<typeof productQuerySchema.querystring>;