import { requireAdmin } from "../../guards/requireAdmin";
import { ZodFastifyInstance } from "../../types/fastify";
import { uploadImageService } from "./images.service";

export async function uploadImageRoutes(app: ZodFastifyInstance) {
  app.post(
    "/upload",
    { preHandler: [requireAdmin] },
    async (req, reply) => {
      const file = await req.file();

      if (!file) {
        return reply.status(400).send({ message: "Image file is required" });
      }

      if (!file.mimetype.startsWith("image/")) {
        return reply.status(400).send({ message: "Only image files allowed" });
      }

      const fields = file.fields as {
        productId?: { value: string };
      };

      const productId = fields?.productId?.value;

      if (!productId) {
        return reply.status(400).send({ message: "productId is required" });
      }

      const image = await uploadImageService(app.prisma, {
        file,
        productId,
      });

      return reply.status(201).send({
        message: "uploaded",
        data: image,
      });
    }
  );
}
