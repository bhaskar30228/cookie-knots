"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateCategoryResponseSchema = exports.GetAllCategoriesResponseSchema = exports.CategoryResponseSchema = exports.categoryQuerySchema = exports.createCategorySchema = void 0;
const zod_1 = require("zod");
// 1. Create Category Schema
exports.createCategorySchema = {
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, "Category name is required"),
        slug: zod_1.z.string().min(1, "Slug is required"),
        isActive: zod_1.z.boolean().optional().default(true),
    }),
};
// 2. Get All Categories Query Schema (Pagination & Filtering)
exports.categoryQuerySchema = {
    querystring: zod_1.z.object({
        page: zod_1.z.coerce.number().int().min(1).default(1),
        limit: zod_1.z.coerce.number().int().min(1).max(100).default(20),
        isActive: zod_1.z.coerce.boolean().optional(),
    }),
};
// 3. Individual Category Response Object
exports.CategoryResponseSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    name: zod_1.z.string(),
    slug: zod_1.z.string(),
    isActive: zod_1.z.boolean(),
    createdAt: zod_1.z.coerce.string(),
});
// 4. Combined Response Schemas
exports.GetAllCategoriesResponseSchema = zod_1.z.object({
    categories: zod_1.z.array(exports.CategoryResponseSchema),
    total: zod_1.z.number().optional(),
});
exports.CreateCategoryResponseSchema = zod_1.z.object({
    category: exports.CategoryResponseSchema,
    message: zod_1.z.string(),
});
