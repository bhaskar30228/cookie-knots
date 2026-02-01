import { z } from "zod";
import {
  productSchema,
  createProductSchema,
  updateProductSchema,
  productImageSchema,
  productQuerySchema,
} from "./schema";

/* ---------- Core ---------- */
export type Product = z.infer<typeof productSchema>;
export type ProductImage = z.infer<typeof productImageSchema>;

/* ---------- Inputs ---------- */
export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ProductQueryInput = z.infer<typeof productQuerySchema.querystring>;