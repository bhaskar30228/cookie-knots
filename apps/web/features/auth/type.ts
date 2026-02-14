import z from "zod";
import { AddAddressSchema, LoginSchema, UpdateUserSchema, VerifyUserInputSchema } from "./schema";
import { RegisterSchema } from "./schema";
export type LoginInput = z.infer<typeof LoginSchema>;

export type RegisterInput=z.infer<typeof RegisterSchema>

export type AddressInput=z.infer<typeof AddAddressSchema>

export type updateProfileInput=z.infer<typeof UpdateUserSchema>

export type VerifyUserInput=z.infer<typeof VerifyUserInputSchema>