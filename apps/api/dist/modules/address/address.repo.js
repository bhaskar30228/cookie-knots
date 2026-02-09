"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addressRepo = void 0;
exports.addressRepo = {
    create: async (prisma, data) => {
        return prisma.address.create({
            data
        });
    }
};
