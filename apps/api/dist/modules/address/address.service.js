"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAddressService = createAddressService;
const AppErrors_1 = require("../../errors/AppErrors");
const address_repo_1 = require("./address.repo");
async function createAddressService(prisma, data) {
    const newAdd = await address_repo_1.addressRepo.create(prisma, data);
    if (!newAdd) {
        throw new AppErrors_1.AppError("Address creation failed", 500);
    }
    return { newAdd, message: "Address create successfully" };
}
