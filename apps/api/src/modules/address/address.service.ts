import {PrismaClient} from "@mydb/db"
import { CreateCategoryInput } from "../category/categorySchema";
import { CreateAddressInput, CreateAddressSchema } from "./addressSchema";
import { AppError } from "../../errors/AppErrors";
import { addressRepo } from "./address.repo";

export async function createAddressService(prisma:PrismaClient,data:CreateAddressInput) {
    const newAdd=await addressRepo.create(prisma,data)
    if(!newAdd){
        throw new AppError("Address creation failed",500);
    }
    return {newAdd,message:"Address create successfully"}
}