import { request } from "https";
import { requireAdmin } from "../../guards/requireAdmin";
import { requireAuth } from "../../guards/requireAuth";
import { ZodFastifyInstance } from "../../types/fastify";
import { createProductService, getAllProductsService, getProductById, updateProductService } from "./product.service";
import {  CreateProductResponseSchema, createProductSchema, getProductByIdSchema, GetProductsResponseSchema, ProductQueryInput, productQuerySchema, UpdateProductInput, UpdateProductParams, UpdateProductResponseSchema, updateProductSchema } from "./productsSchema";

export async function productRoutes(app: ZodFastifyInstance) {
    app.get("/products",
        {   preHandler:[requireAuth],
            schema:{
                ...productQuerySchema,
                response:{
                    200: GetProductsResponseSchema
                }
            }
        },
        async(request,reply)=>{
            const products=await getAllProductsService(app.prisma,request.query);
            const serializedProducts = products.map(p => ({
                ...p,
                createdAt: p.createdAt.toISOString(),
                updatedAt: p.updatedAt.toISOString(),
            }));
            return reply.status(200).send({products:serializedProducts});
        }
        
    )

    app.post("/products",
    {
        preHandler:[requireAdmin],
        schema: {
            ...createProductSchema,
            response: {
                201: CreateProductResponseSchema
            }
        }
    },
    async(request,reply)=>{
        const products=await createProductService(app.prisma,request.body);
        const serializedProducts ={
                ...products,
                createdAt: products.createdAt.toISOString(),
                updatedAt: products.updatedAt.toISOString(),
            };
        return reply.status(201).send({product:serializedProducts});
    }
    )

    app.put("/products/:id",
    {
        preHandler:[requireAdmin],
        schema:{
            ...updateProductSchema,
            response:{
                200: UpdateProductResponseSchema
            }
        }
    },
    async(request,reply)=>{
        const productId=request.params.id;
        const updateData=request.body;
        const updatedProduct=await updateProductService(app.prisma,productId,updateData);
        const serializedProducts ={
                ...updatedProduct,
                createdAt: updatedProduct.createdAt.toISOString(),
                updatedAt: updatedProduct.updatedAt.toISOString(),
            };
        return reply.status(200).send({updatedProduct:serializedProducts});
    }
    )

    app.get("/products/:id",
        {
            preHandler:[requireAuth],
            schema:{
                ...getProductByIdSchema,
                response:{
                    200: CreateProductResponseSchema
                }
            }
        },
        async(request,reply)=>{
            const productId=request.params.id;
            const product=await getProductById(app.prisma,productId)
            const serializedProducts ={
                ...product,
                createdAt: product.createdAt.toISOString(),
                updatedAt: product.updatedAt.toISOString(),
            };
            return reply.status(200).send({product:serializedProducts})
        }

    )
}