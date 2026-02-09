"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAdmin = requireAdmin;
const AppErrors_1 = require("../errors/AppErrors");
async function requireAdmin(request) {
    if (!request.user || request.user.role !== "ADMIN") {
        throw new AppErrors_1.AppError("Forbidden: Admins only", 403);
    }
}
