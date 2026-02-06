import {z} from "zod"

export const CreateAddressSchema={
    body:z.object({
        userId:z.string(),
        fullName:z.string(),
        phone:z.string(),
        line1:z.string(),
        line2:z.string().optional(),
        city:z.string(),
        state:z.string(),
        postalCode:z.string(),
        country:z.string()
    })
}

export const AddressResponseSchema=z.object({
    id: z.string().uuid(),
    userId: z.string(),
    fullName: z.string(),
    phone: z.string(),
    line1: z.string(),
    line2: z.string().nullable().optional(),
    city: z.string(),
    state: z.string(),
    postalCode: z.string(),
    country: z.string(),
})

export const CreateAddressResponseSchema = z.object({
  address: AddressResponseSchema,
  message: z.string()
})


export type CreateAddressInput=z.infer<typeof CreateAddressSchema.body>