"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginRoutes = loginRoutes;
const requireAuth_1 = require("../../guards/requireAuth");
const login_service_1 = require("./login.service");
const loginSchema_1 = require("./loginSchema");
async function loginRoutes(app) {
    app.post("/verify-otp", {
        config: {
            rateLimit: { max: 5, timeWindow: '1 minute',
                errorResponseBuilder: () => ({
                    statusCode: 429,
                    message: "Too many failed attempts. Please wait a minute before trying again."
                })
            },
        }
    }, async (request, reply) => {
        const { userId, otp } = request.body;
        const result = await (0, login_service_1.verifyOtpService)(app.prisma, userId, otp);
        return reply.status(200).send({ message: result });
    });
    app.post("/login", {
        schema: {
            body: loginSchema_1.loginSchema
        },
    }, async (request, reply) => {
        const login = await (0, login_service_1.loginService)(app.prisma, request.body);
        reply.setCookie("auth_token", login.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60
        });
        return reply.status(200).send({ message: login.message, token: login.token });
    });
    app.post("/register", {
        schema: {
            body: loginSchema_1.registerSchema,
        },
    }, async (request, reply) => {
        const register = await (0, login_service_1.registerService)(app.prisma, request.body);
        return reply.status(201).send({ message: register.message, userId: register.userId });
    });
    app.get("/me", {
        preHandler: [requireAuth_1.requireAuth],
    }, async (request, reply) => {
        try {
            if (!request.user || !request.user.sub) {
                return reply.status(401).send({ message: "Token payload missing user ID" });
            }
            const user = await (0, login_service_1.getMeService)(app.prisma, request.user.sub);
            return reply.status(200).send({
                user,
                authenticated: true
            });
        }
        catch (error) {
            return reply.status(404).send({
                message: "User not found",
                authenticated: false
            });
        }
    });
    app.put("/me/profile", {
        preHandler: [requireAuth_1.requireAuth],
        schema: {
            body: loginSchema_1.UpdateUserSchema
        }
    }, async (request, reply) => {
        try {
            const userId = request.user?.sub;
            if (!userId) {
                return reply.status(401).send({ message: "Unauthorized: No user ID found" });
            }
            const updatedUser = await (0, login_service_1.updateMeService)(app.prisma, userId, request.body);
            return reply.status(200).send({
                message: updatedUser.message,
                updatedUser: updatedUser.updated
            });
        }
        catch (error) {
            app.log.error(error);
            return reply.status(500).send({ message: "Internal server error during update" });
        }
    });
    app.post("/logout", {
        preHandler: [requireAuth_1.requireAuth],
    }, async (request, reply) => {
        reply.clearCookie("auth_token", {
            path: "/",
            httpOnly: true,
            secure: process.env.NODE_ENV == "production",
            sameSite: "lax"
        });
        return reply.status(200).send({ message: "Logged out successfully" });
    });
}
