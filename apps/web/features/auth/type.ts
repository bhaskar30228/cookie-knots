import z from "zod";
import { LoginSchema } from "./schema";

export type LoginInput = z.infer<typeof LoginSchema>;