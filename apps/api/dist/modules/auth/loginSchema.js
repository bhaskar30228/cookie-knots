"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateUserSchema = exports.registerSchema = exports.loginSchema = void 0;
const zod_1 = require("zod");
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(6),
});
const RoleEnum = zod_1.z.enum(["CUSTOMER", "ADMIN"]);
exports.registerSchema = exports.loginSchema.extend({
    name: zod_1.z.string().min(2).max(100),
    role: zod_1.z.enum(["ADMIN", "CUSTOMER"]).optional(),
});
exports.UpdateUserSchema = zod_1.z.object({
    name: zod_1.z.string().min(2, "Name must be at least 2 characters").optional(),
    email: zod_1.z.string().email("Invalid email address").optional(),
});
