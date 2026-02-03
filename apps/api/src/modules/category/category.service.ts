import {PrismaClient} from "@mydb/db"
import { ProductQueryInput } from "../product/productsSchema";
import { categoryRepo } from "./category.repo";
import { AppError } from "../../errors/AppErrors";
import { CreateCategoryInput } from "./categorySchema";
export async function getAllCategoriesService(prisma:PrismaClient,query:ProductQueryInput){
    const {page,limit,isActive}=query
    const categories=await categoryRepo.getAll(prisma,{page,limit,isActive});
    if(!categories){
        throw new AppError("No Category found",404)
    }
    return categories
}

export async function createCategoryService(prisma:PrismaClient,data:CreateCategoryInput) {
    const existing=await prisma.category.findUnique({
        where:{slug:data.slug}
    })

    if (existing) {
        throw new AppError("A Category with this slug already exists", 400);
    }

    const newCategory=await categoryRepo.create(prisma,data)

    if(!newCategory){
        throw new AppError("Category creation failed",500);
    }
    return {newCategory,message:"Category Crated Successfully"};
}