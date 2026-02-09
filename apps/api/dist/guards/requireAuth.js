"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = requireAuth;
const AppErrors_1 = require("../errors/AppErrors");
async function requireAuth(request) {
    if (!request.user) {
        throw new AppErrors_1.AppError("Unauthorized", 401);
    }
}
