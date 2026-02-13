"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildServer = buildServer;
const fastify_1 = __importDefault(require("fastify"));
const fastify_type_provider_zod_1 = require("fastify-type-provider-zod");
const prisma_1 = require("./plugins/prisma");
const AppErrors_1 = require("./errors/AppErrors");
const login_route_1 = require("./modules/auth/login.route");
const cookie_1 = __importDefault(require("@fastify/cookie"));
const auth_1 = require("./plugins/auth");
const products_route_1 = require("./modules/product/products.route");
const cors_1 = __importDefault(require("@fastify/cors"));
const category_route_1 = require("./modules/category/category.route");
const multipart_1 = __importDefault(require("@fastify/multipart"));
const images_route_1 = require("./modules/images/images.route");
const address_route_1 = require("./modules/address/address.route");
const mail_queue_1 = require("./lib/mail.queue");
const rate_limit_1 = __importDefault(require("@fastify/rate-limit"));
function buildServer() {
    const app = (0, fastify_1.default)({ logger: true })
        .withTypeProvider();
    app.setValidatorCompiler(fastify_type_provider_zod_1.validatorCompiler);
    app.setSerializerCompiler(fastify_type_provider_zod_1.serializerCompiler);
    app.register(multipart_1.default, {
        limits: {
            fileSize: 5 * 1024 * 1024, // 5MB max
        },
    });
    app.register(rate_limit_1.default, {
        global: false,
        errorResponseBuilder: (request, context) => {
            return {
                statusCode: 429,
                error: "Too Many Requests",
                message: `You are doing that too much. Please try again in ${context.after}.`
            };
        }
    });
    app.register(cookie_1.default, {
        secret: "boht bada secret",
    });
    app.register(cors_1.default, {
        origin: ['http://localhost:3000',
            'https://cookie-knots-web.vercel.app'
        ],
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ['Content-Type'],
        credentials: true,
    });
    app.addHook('onReady', async () => {
        app.log.info("BullMQ Worker is ready and listening for jobs");
    });
    // Plugins
    app.register(prisma_1.prismaPlugin);
    app.register(auth_1.authPlugin);
    // Routes
    app.register(login_route_1.loginRoutes, { prefix: "/api/v1/auth" });
    app.register(products_route_1.productRoutes, { prefix: "/api/v1" });
    app.register(category_route_1.categoryRoutes, { prefix: "/api/v1/admin" });
    app.register(products_route_1.productRoutes, { prefix: "/api/v1/admin" });
    app.register(images_route_1.uploadImageRoutes, { prefix: "/api/v1/admin/images" });
    app.register(address_route_1.AddressRoutes, { prefix: "/api/v1/auth" });
    app.addHook("onClose", async () => {
        await mail_queue_1.mailWorker.close();
    });
    app.setErrorHandler((error, request, reply) => {
        if (error instanceof AppErrors_1.AppError) {
            return reply.status(error.statusCode).send({
                message: error.message,
            });
        }
        if (error.statusCode === 429) {
            return reply.status(429).send({
                message: error.message,
            });
        }
        app.log.error(error);
        return reply.status(500).send({
            message: "Internal Server Error",
        });
    });
    return app;
}
