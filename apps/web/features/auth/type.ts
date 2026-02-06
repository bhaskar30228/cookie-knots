import z from "zod";
import { AddAddressSchema, LoginSchema } from "./schema";
import { RegisterSchema } from "./schema";
export type LoginInput = z.infer<typeof LoginSchema>;

export type RegisterInput=z.infer<typeof RegisterSchema>

export type AddressInput=z.infer<typeof AddAddressSchema>