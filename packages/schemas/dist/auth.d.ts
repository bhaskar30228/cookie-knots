import { z } from "zod";
export declare const loginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export type loginInput = z.infer<typeof loginSchema>;
export declare const registerSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
} & {
    name: z.ZodString;
    role: z.ZodOptional<z.ZodEnum<["ADMIN", "CUSTOMER"]>>;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
    name: string;
    role?: "ADMIN" | "CUSTOMER" | undefined;
}, {
    email: string;
    password: string;
    name: string;
    role?: "ADMIN" | "CUSTOMER" | undefined;
}>;
export type registerInput = z.infer<typeof registerSchema>;
