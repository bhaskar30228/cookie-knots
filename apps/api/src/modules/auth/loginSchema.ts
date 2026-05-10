import {z} from "zod";

export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});
const RoleEnum = z.enum(["CUSTOMER", "ADMIN"]); 

export type loginInput=z.infer<typeof loginSchema>;

export const registerSchema = loginSchema.extend({
  name: z.string().min(2).max(100),
  role: RoleEnum.optional(),
});

export const googleAuthSchema=z.object({
  email: z.string(),
  name:z.string(),
  googleId:z.string()
});

export type AuthInput=z.infer<typeof googleAuthSchema>

export type registerInput=z.infer<typeof registerSchema>;

export const UpdateUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").optional(),
  email: z.string().email("Invalid email address").optional(),
});

export type updateProfileInput=z.infer<typeof UpdateUserSchema>

export const registerHeadersSchema = z.object({
  "idempotency-key": z.string(),
});