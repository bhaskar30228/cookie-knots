import { requireAdmin } from "../../guards/requireAdmin";
import { ZodFastifyInstance } from "../../types/fastify";
import {  createCategoryService, getAllCategoriesService } from "./category.service";
import { categoryQuerySchema, CreateCategoryResponseSchema, createCategorySchema, GetAllCategoriesResponseSchema } from "./categorySchema";

export async function categoryRoutes(app:ZodFastifyInstance){
    app.get("/category",{
        preHandler:[requireAdmin],
        schema:{
            ...categoryQuerySchema,
            response:{
                200:GetAllCategoriesResponseSchema
            }
        }
    },
    async(request,reply)=>{
        const category=await getAllCategoriesService(app.prisma,request.query);
        return reply.status(200).send({categories:category});
    }
),
    app.post("/category",{
        preHandler:[requireAdmin],
        schema:{
            ...createCategorySchema,
            response:{
                201:CreateCategoryResponseSchema,
            }
        }
    },
    async(request,reply)=>{
        const category=await createCategoryService(app.prisma,request.body)
        const categoryData=category.newCategory
        return reply.status(201).send({category:categoryData,message:category.message})
    }
)
}