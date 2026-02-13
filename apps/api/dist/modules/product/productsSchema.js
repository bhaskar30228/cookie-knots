"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateProductResponseSchema = exports.CreateProductResponseSchema = exports.GetProductByIdResponseSchema = exports.GetProductsResponseSchema = exports.ProductResponseSchema = exports.ImageResponseSchema = exports.getProductByIdSchema = exports.productQuerySchema = exports.updateProductSchema = exports.createProductSchema = void 0;
const zod_1 = require("zod");
exports.createProductSchema = {
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, "Name is required"),
        slug: zod_1.z.string().min(1, "Slug is required"),
        description: zod_1.z.string().min(1, "Description is required"),
        price: zod_1.z.number().int().positive("Price must be a positive integer"),
        categoryId: zod_1.z.string().uuid("Invalid Category ID format"),
        stock: zod_1.z.number().optional(),
    }),
};
exports.updateProductSchema = {
    body: zod_1.z.object({
        name: zod_1.z.string().optional(),
        description: zod_1.z.string().optional(),
        price: zod_1.z.number().int().positive().optional(),
        isActive: zod_1.z.boolean().optional(),
        categoryId: zod_1.z.string().uuid().optional(),
        stock: zod_1.z.number().optional(),
        reserved: zod_1.z.number().optional(),
    }),
    params: zod_1.z.object({
        id: zod_1.z.string().uuid(),
    }),
};
exports.productQuerySchema = {
    querystring: zod_1.z.object({
        page: zod_1.z.coerce.number().int().min(1).default(1),
        limit: zod_1.z.coerce.number().int().min(1).max(50).default(10),
        isActive: zod_1.z.coerce.boolean().optional(),
        categoryId: zod_1.z.string().uuid().optional(),
    }),
};
exports.getProductByIdSchema = {
    params: zod_1.z.object({
        id: zod_1.z.string().uuid(),
    }),
};
exports.ImageResponseSchema = zod_1.z.object({
    id: zod_1.z.string(),
    url: zod_1.z.string().url(),
    altText: zod_1.z.string().nullable().optional(),
    productId: zod_1.z.string(),
});
// Response Schemas
exports.ProductResponseSchema = zod_1.z.object({
    id: zod_1.z.string(),
    name: zod_1.z.string(),
    slug: zod_1.z.string(),
    description: zod_1.z.string(),
    price: zod_1.z.number(),
    isActive: zod_1.z.boolean(),
    categoryId: zod_1.z.string(), // Added to match your Prisma model
    createdAt: zod_1.z.coerce.string(), // Use coerce to handle Date objects
    updatedAt: zod_1.z.coerce.string(),
    images: zod_1.z.array(exports.ImageResponseSchema),
});
exports.GetProductsResponseSchema = zod_1.z.object({
    products: zod_1.z.array(exports.ProductResponseSchema),
});
exports.GetProductByIdResponseSchema = zod_1.z.object({
    product: exports.ProductResponseSchema,
});
exports.CreateProductResponseSchema = zod_1.z.object({
    product: exports.ProductResponseSchema,
    message: zod_1.z.string(),
});
exports.UpdateProductResponseSchema = zod_1.z.object({
    updatedProduct: exports.ProductResponseSchema,
    message: zod_1.z.string(),
});
