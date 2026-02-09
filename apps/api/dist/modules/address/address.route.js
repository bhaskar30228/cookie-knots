"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressRoutes = AddressRoutes;
const requireAuth_1 = require("../../guards/requireAuth");
const address_service_1 = require("./address.service");
const addressSchema_1 = require("./addressSchema");
async function AddressRoutes(app) {
    app.post("/user/address", {
        preHandler: [requireAuth_1.requireAuth],
        schema: {
            body: addressSchema_1.CreateAddressSchema.body,
            response: {
                201: addressSchema_1.CreateAddressResponseSchema
            }
        }
    }, async (request, reply) => {
        const addressData = await (0, address_service_1.createAddressService)(app.prisma, request.body);
        return reply.status(201).send({ address: addressData.newAdd, message: addressData.message });
    });
}
