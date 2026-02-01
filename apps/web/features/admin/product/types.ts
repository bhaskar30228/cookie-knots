import {z} from 'zod';

import {
    createProductSchema,
    updateProductSchema,
    productQuerySchema,
} from './schema';

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ProductQueryInput = z.infer<typeof productQuerySchema.querystring>;