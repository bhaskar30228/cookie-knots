import { z } from "zod";
export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});
export const registerSchema = loginSchema.extend({
    name: z.string().min(2).max(100),
    role: z.enum(["ADMIN", "CUSTOMER"]).optional(),
});
