"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadImageRoutes = uploadImageRoutes;
const requireAdmin_1 = require("../../guards/requireAdmin");
const images_service_1 = require("./images.service");
async function uploadImageRoutes(app) {
    app.post("/upload", { preHandler: [requireAdmin_1.requireAdmin] }, async (req, reply) => {
        const file = await req.file();
        if (!file) {
            return reply.status(400).send({ message: "Image file is required" });
        }
        if (!file.mimetype.startsWith("image/")) {
            return reply.status(400).send({ message: "Only image files allowed" });
        }
        const fields = file.fields;
        const productId = fields?.productId?.value;
        if (!productId) {
            return reply.status(400).send({ message: "productId is required" });
        }
        const image = await (0, images_service_1.uploadImageService)(app.prisma, {
            file,
            productId,
        });
        return reply.status(201).send({
            message: "uploaded",
            data: image,
        });
    });
}
