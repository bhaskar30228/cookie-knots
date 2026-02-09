import { PrismaClient } from "@mydb/db";
import { getCloudinary } from "../../config/cloudinary";
import { createProductImage } from "./images.repo";
import { MultipartFile } from "@fastify/multipart";

type UploadImageInput = {
  file: MultipartFile;
  productId: string;
};

export async function uploadImageService(
  prisma: PrismaClient,
  data: UploadImageInput
) {
  const uploadResult = await new Promise<any>((resolve, reject) => {
    const cloudinary = getCloudinary();
    const cloudinaryStream = cloudinary.uploader.upload_stream(
      {
        folder: "products",
        resource_type: "image",
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    data.file.file.pipe(cloudinaryStream);
  });

  return createProductImage(prisma, {
    url: uploadResult.secure_url,
    productId: data.productId,
  });
}
