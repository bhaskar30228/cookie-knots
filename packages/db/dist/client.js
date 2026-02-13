"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrismaClient = getPrismaClient;
const client_1 = require("@prisma/client");
let prisma = null;
function getPrismaClient() {
    console.log(prisma, "is prisma hai ki ni ");
    if (!prisma) {
        prisma = new client_1.PrismaClient();
    }
    return prisma;
}
