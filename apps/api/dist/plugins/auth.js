"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authPlugin = void 0;
const fastify_plugin_1 = __importDefault(require("fastify-plugin"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
exports.authPlugin = (0, fastify_plugin_1.default)(async (app) => {
    app.decorateRequest("user", undefined);
    app.addHook("preHandler", async (request) => {
        const token = request.cookies?.auth_token;
        if (!token) {
            return;
        }
        try {
            const payload = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
            request.user = payload;
        }
        catch {
            request.user = undefined;
        }
    });
});
