"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryRoutes = categoryRoutes;
const requireAdmin_1 = require("../../guards/requireAdmin");
const category_service_1 = require("./category.service");
const categorySchema_1 = require("./categorySchema");
async function categoryRoutes(app) {
    app.get("/category", {
        preHandler: [requireAdmin_1.requireAdmin],
        schema: {
            ...categorySchema_1.categoryQuerySchema,
            response: {
                200: categorySchema_1.GetAllCategoriesResponseSchema
            }
        }
    }, async (request, reply) => {
        const category = await (0, category_service_1.getAllCategoriesService)(app.prisma, request.query);
        return reply.status(200).send({ categories: category });
    }),
        app.post("/category", {
            preHandler: [requireAdmin_1.requireAdmin],
            schema: {
                ...categorySchema_1.createCategorySchema,
                response: {
                    201: categorySchema_1.CreateCategoryResponseSchema,
                }
            }
        }, async (request, reply) => {
            const category = await (0, category_service_1.createCategoryService)(app.prisma, request.body);
            const categoryData = category.newCategory;
            return reply.status(201).send({ category: categoryData, message: category.message });
        });
}
