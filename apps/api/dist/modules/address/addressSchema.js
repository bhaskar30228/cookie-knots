"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateAddressResponseSchema = exports.AddressResponseSchema = exports.CreateAddressSchema = void 0;
const zod_1 = require("zod");
exports.CreateAddressSchema = {
    body: zod_1.z.object({
        userId: zod_1.z.string(),
        fullName: zod_1.z.string(),
        phone: zod_1.z.string(),
        line1: zod_1.z.string(),
        line2: zod_1.z.string().optional(),
        city: zod_1.z.string(),
        state: zod_1.z.string(),
        postalCode: zod_1.z.string(),
        country: zod_1.z.string()
    })
};
exports.AddressResponseSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    userId: zod_1.z.string(),
    fullName: zod_1.z.string(),
    phone: zod_1.z.string(),
    line1: zod_1.z.string(),
    line2: zod_1.z.string().nullable().optional(),
    city: zod_1.z.string(),
    state: zod_1.z.string(),
    postalCode: zod_1.z.string(),
    country: zod_1.z.string(),
});
exports.CreateAddressResponseSchema = zod_1.z.object({
    address: exports.AddressResponseSchema,
    message: zod_1.z.string()
});
