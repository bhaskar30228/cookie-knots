import {z} from 'zod';

export const productImageSchema = z.object({
    id:z.string().uuid().optional(),
    url:z.string().url(),
    altText:z.string().optional(),
    order:z.number().optional(),
});


export const productSchema = z.object({
    id:z.string().uuid(),
    name:z.string().min(1).max(255),
    description:z.string().optional(),  
    price:z.number().nonnegative(),
    isActive:z.boolean().default(true),
    images:z.array(productImageSchema).optional(),
    createdAt:z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Invalid date format",
    }),
    updatedAt:z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Invalid date format",
    }),
});



export const createProductSchema = {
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
};

export const updateProductSchema = {
    name: z.string().optional(),
    description: z.string().optional(),
    price: z.number().int().positive().optional(),
    isActive: z.boolean().optional(),
};


export const productQuerySchema = {
  querystring: z.object({
    page: z.number().int().min(1).default(1),
    limit: z.number().int().min(1).max(50).default(10),
    isActive: z.boolean().optional(),
  }),
};