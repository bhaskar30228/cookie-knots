"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productRoutes = productRoutes;
const requireAdmin_1 = require("../../guards/requireAdmin");
const requireAuth_1 = require("../../guards/requireAuth");
const product_service_1 = require("./product.service");
const productsSchema_1 = require("./productsSchema");
async function productRoutes(app) {
    app.get("/products", { preHandler: [requireAuth_1.requireAuth],
        schema: {
            ...productsSchema_1.productQuerySchema,
            response: {
                200: productsSchema_1.GetProductsResponseSchema
            }
        }
    }, async (request, reply) => {
        const products = await (0, product_service_1.getAllProductsService)(app.prisma, request.query);
        const serializedProducts = products.map(p => ({
            ...p,
            createdAt: p.createdAt.toISOString(),
            updatedAt: p.updatedAt.toISOString(),
        }));
        return reply.status(200).send({ products: serializedProducts });
    });
    app.post("/products", {
        preHandler: [requireAdmin_1.requireAdmin],
        schema: {
            ...productsSchema_1.createProductSchema,
            response: {
                201: productsSchema_1.CreateProductResponseSchema
            }
        }
    }, async (request, reply) => {
        const products = await (0, product_service_1.createProductService)(app.prisma, request.body);
        const productData = products.newProduct;
        const serializedProduct = {
            ...productData,
            createdAt: productData.createdAt.toISOString(),
            updatedAt: productData.updatedAt.toISOString(),
        };
        return reply.status(201).send({ product: serializedProduct, message: products.message });
    });
    app.put("/products/:id", {
        preHandler: [requireAdmin_1.requireAdmin],
        schema: {
            ...productsSchema_1.updateProductSchema,
            response: {
                200: productsSchema_1.UpdateProductResponseSchema
            }
        }
    }, async (request, reply) => {
        const productId = request.params.id;
        const updateData = request.body;
        const updatedProduct = await (0, product_service_1.updateProductService)(app.prisma, productId, updateData);
        const updatedData = updatedProduct.updateProduct;
        const serializedProducts = {
            ...updatedData,
            createdAt: updatedData.createdAt.toISOString(),
            updatedAt: updatedData.updatedAt.toISOString(),
        };
        return reply.status(200).send({ updatedProduct: serializedProducts, message: updatedProduct.message });
    });
    app.get("/products/:id", {
        preHandler: [requireAdmin_1.requireAdmin],
        schema: {
            ...productsSchema_1.getProductByIdSchema,
            response: {
                // Use the single product schema here
                200: productsSchema_1.GetProductByIdResponseSchema
            }
        }
    }, async (request, reply) => {
        const productId = request.params.id;
        const result = await (0, product_service_1.getProductById)(app.prisma, productId);
        // Destructure the product from your service return { product }
        const actualProduct = result.product;
        const serializedProduct = {
            ...actualProduct,
            // Prisma Date objects must be converted to strings for JSON
            createdAt: actualProduct.createdAt.toISOString(),
            updatedAt: actualProduct.updatedAt.toISOString(),
        };
        return reply.status(200).send({
            product: serializedProduct,
        });
    });
}
