"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProductImage = createProductImage;
async function createProductImage(prisma, data) {
    return prisma.productImage.create({
        data,
    });
}
