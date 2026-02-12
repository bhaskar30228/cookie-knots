import Fastify from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { validatorCompiler, serializerCompiler } from "fastify-type-provider-zod";
import { prismaPlugin } from "./plugins/prisma";
import { AppError } from "./errors/AppErrors"
import { loginRoutes } from "./modules/auth/login.route";
import cookie from "@fastify/cookie";
import { authPlugin } from "./plugins/auth";
import { productRoutes } from "./modules/product/products.route";
import cors from '@fastify/cors';
import { categoryRoutes } from "./modules/category/category.route";
import multipart from "@fastify/multipart";
import { uploadImageRoutes } from "./modules/images/images.route";
import { AddressRoutes } from "./modules/address/address.route";
import { mailWorker } from "./lib/mail.queue";
import rateLimit from '@fastify/rate-limit';

export function buildServer() {
  const app = Fastify({ logger: true })
    .withTypeProvider<ZodTypeProvider>();
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);
  
  app.register(multipart, {
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max
  },
  });

  app.register(rateLimit, {
    global: false 
  });

  app.register(cookie, {
  secret: "boht bada secret",
  });
  app.register(cors, {
    origin: ['http://localhost:3000',
      'https://cookie-knots-web.vercel.app'
    ],
    
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type' ] ,
    credentials: true,             
  });
  app.addHook('onReady', async () => {
    app.log.info("BullMQ Worker is ready and listening for jobs");
  });
  // Plugins
  app.register(prismaPlugin);
  app.register(authPlugin);
  
  // Routes
  app.register(loginRoutes, { prefix: "/api/v1/auth" });
  app.register(productRoutes, { prefix: "/api/v1" });
  app.register(categoryRoutes, { prefix: "/api/v1/admin" });
  app.register(productRoutes, { prefix: "/api/v1/admin" });
  app.register(uploadImageRoutes, { prefix: "/api/v1/admin/images" });
  app.register(AddressRoutes,{ prefix: "/api/v1/auth" })
  
  app.addHook("onClose", async () => {
    await mailWorker.close();
  });
app.setErrorHandler((error, request, reply) => {
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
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
