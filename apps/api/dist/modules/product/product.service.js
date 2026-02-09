"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllProductsService = getAllProductsService;
exports.createProductService = createProductService;
exports.updateProductService = updateProductService;
exports.getProductById = getProductById;
const AppErrors_1 = require("../../errors/AppErrors");
const product_repo_1 = require("./product.repo");
async function getAllProductsService(prisma, query) {
    const { page, limit, isActive } = query;
    const products = await product_repo_1.productRepo.getAll(prisma, { page, limit, isActive });
    if (!products) {
        throw new AppErrors_1.AppError("No products found", 404);
    }
    return products;
    ``;
}
async function createProductService(prisma, input) {
    const existing = await prisma.product.findUnique({
        where: { slug: input.slug }
    });
    if (existing) {
        throw new AppErrors_1.AppError("A product with this slug already exists", 400);
    }
    const newProduct = await product_repo_1.productRepo.create(prisma, input);
    if (!newProduct) {
        throw new AppErrors_1.AppError("Product creation failed", 500);
    }
    return { newProduct, message: "Product Crated Successfully" };
}
async function updateProductService(prisma, productId, updateData) {
    const updateProduct = await product_repo_1.productRepo.update(prisma, productId, updateData);
    if (!updateProduct) {
        throw new AppErrors_1.AppError("Product update failed", 500);
    }
    return { updateProduct, message: "Product Updated Successfully" };
}
async function getProductById(prisma, productId) {
    const product = await product_repo_1.productRepo.get(prisma, productId);
    if (!product) {
        throw new AppErrors_1.AppError("Product not found");
    }
    return { product };
}
