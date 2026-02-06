import {PrismaClient} from "@mydb/db"
import { CreateAddressInput } from "./addressSchema"
export const addressRepo={
    create:async (prisma:PrismaClient,data:CreateAddressInput)=>{
        return prisma.address.create({
            data
        })
    }
}