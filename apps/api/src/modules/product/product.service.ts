import { PrismaClient } from "@mydb/db";import { AppError } from "../../errors/AppErrors";
import { CreateProductInput, ProductQueryInput, UpdateProductInput } from "./productsSchema";
import { productRepo } from "./product.repo";

export async function getAllProductsService(prisma: PrismaClient,query: ProductQueryInput) {
    const {page,limit,isActive} = query;
    const products=await productRepo.getAll(prisma,{page,limit,isActive});
    if(!products){
        throw new AppError("No products found",404);
    }
    return products;``
}


export async function createProductService(prisma: PrismaClient, input: CreateProductInput) {
    const existing = await prisma.product.findUnique({
        where: { slug: input.slug }
    });

    if (existing) {
        throw new AppError("A product with this slug already exists", 400);
    }
    
    const newProduct=await productRepo.create(prisma,input);
    if(!newProduct){
        throw new AppError("Product creation failed",500);
    }
    return {newProduct,message:"Product Crated Successfully"};
}



export async function updateProductService(prisma: PrismaClient, productId: string, updateData: UpdateProductInput) {
    const updateProduct=await productRepo.update(prisma,productId,updateData);
    if(!updateProduct){
        throw new AppError("Product update failed",500);
    }
    return {updateProduct,message:"Product Updated Successfully"};
}


export async function getProductById(prisma:PrismaClient,productId:string){
    const product=await productRepo.get(prisma,productId);
    if(!product){
        throw new AppError("Product not found")
    }
    return {product};
}
