import { requireAuth } from "../../guards/requireAuth";
import { ZodFastifyInstance } from "../../types/fastify";
import { createAddressService } from "./address.service";
import { CreateAddressResponseSchema, CreateAddressSchema } from "./addressSchema";

export async function AddressRoutes(app:ZodFastifyInstance){
    app.post("/user/address",{
        preHandler:[requireAuth],
        schema:{
            body:CreateAddressSchema.body,
            response:{
                201:CreateAddressResponseSchema
            }
        }
    },
    async(request,reply)=>{
        const addressData=await createAddressService(app.prisma,request.body);
        return reply.status(201).send({address:addressData.newAdd,message:addressData.message})
    }
)
}