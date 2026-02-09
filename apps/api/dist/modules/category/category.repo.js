"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryRepo = void 0;
exports.categoryRepo = {
    getAll: async (prisma, params) => {
        return prisma.category.findMany({
            where: {
                isActive: params.isActive !== undefined ? params.isActive : true,
            },
            skip: (params.page - 1) * params.limit,
            take: params.limit,
            orderBy: { createdAt: 'desc' },
        });
    },
    create: async (prisma, input) => {
        return prisma.category.create({
            data: {
                name: input.name,
                slug: input.slug,
                isActive: input.isActive
            }
        });
    }
};
