"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadImageService = uploadImageService;
const cloudinary_1 = require("../../config/cloudinary");
const images_repo_1 = require("./images.repo");
async function uploadImageService(prisma, data) {
    const uploadResult = await new Promise((resolve, reject) => {
        const cloudinary = (0, cloudinary_1.getCloudinary)();
        const cloudinaryStream = cloudinary.uploader.upload_stream({
            folder: "products",
            resource_type: "image",
        }, (error, result) => {
            if (error)
                reject(error);
            else
                resolve(result);
        });
        data.file.file.pipe(cloudinaryStream);
    });
    return (0, images_repo_1.createProductImage)(prisma, {
        url: uploadResult.secure_url,
        productId: data.productId,
    });
}
