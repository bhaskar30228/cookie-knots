"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllCategoriesService = getAllCategoriesService;
exports.createCategoryService = createCategoryService;
const category_repo_1 = require("./category.repo");
const AppErrors_1 = require("../../errors/AppErrors");
async function getAllCategoriesService(prisma, query) {
    const { page, limit, isActive } = query;
    const categories = await category_repo_1.categoryRepo.getAll(prisma, { page, limit, isActive });
    if (!categories) {
        throw new AppErrors_1.AppError("No Category found", 404);
    }
    return categories;
}
async function createCategoryService(prisma, data) {
    const existing = await prisma.category.findUnique({
        where: { slug: data.slug }
    });
    if (existing) {
        throw new AppErrors_1.AppError("A Category with this slug already exists", 400);
    }
    const newCategory = await category_repo_1.categoryRepo.create(prisma, data);
    if (!newCategory) {
        throw new AppErrors_1.AppError("Category creation failed", 500);
    }
    return { newCategory, message: "Category Crated Successfully" };
}
