"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.me = exports.loginRepo = void 0;
exports.loginRepo = {
    find: async (prisma, input) => {
        return prisma.user.findUnique({
            where: { email: input.email },
        });
    }
};
exports.me = {
    data: async (prisma, userId) => {
        return prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                isEmailVerified: true,
                createdAt: true,
                addresses: {
                    where: { isDefault: true }
                }
            },
        });
    },
    update: async (prisma, userId, data) => {
        return prisma.user.update({
            where: { id: userId },
            data: {
                name: data.name,
                email: data.email,
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                isEmailVerified: true,
            }
        });
    }
};
