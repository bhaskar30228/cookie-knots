import { requireAdmin } from "../../guards/requireAdmin";
import { requireAuth } from "../../guards/requireAuth";
import { ZodFastifyInstance } from "../../types/fastify";
import { createProductService, getAllProductsService, getProductById, updateProductService } from "./product.service";
import {  CreateProductResponseSchema, createProductSchema, GetProductByIdResponseSchema, getProductByIdSchema, GetProductsResponseSchema, productQuerySchema, UpdateProductResponseSchema, updateProductSchema } from "./productsSchema";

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
        const productData=products.newProduct
        const serializedProduct = {
            ...productData,
            createdAt: productData.createdAt.toISOString(),
            updatedAt: productData.updatedAt.toISOString(),
        };
        return reply.status(201).send({product:serializedProduct,message:products.message});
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
        const updatedData=updatedProduct.updateProduct

        const serializedProducts ={
                ...updatedData,
                createdAt: updatedData.createdAt.toISOString(),
                updatedAt: updatedData.updatedAt.toISOString(),
            };
        return reply.status(200).send({updatedProduct:serializedProducts,message:updatedProduct.message});
    }
    )

    app.get("/products/:id",
    {
        preHandler: [requireAdmin],
        schema: {
            ...getProductByIdSchema,
            response: {
                // Use the single product schema here
                200: GetProductByIdResponseSchema 
            }
        }
    },
    async (request, reply) => {
        const productId = request.params.id;
        const result = await getProductById(app.prisma, productId);
        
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
    },
);
}