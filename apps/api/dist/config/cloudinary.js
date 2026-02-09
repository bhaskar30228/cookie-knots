"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCloudinary = getCloudinary;
const cloudinary_1 = require("cloudinary");
const AppErrors_1 = require("../errors/AppErrors");
let isConfigured = false;
function getCloudinary() {
    if (!process.env.CLOUDINARY_CLOUD_NAME ||
        !process.env.CLOUDINARY_API_KEY ||
        !process.env.CLOUDINARY_API_SECRET) {
        throw new AppErrors_1.AppError("Cloudinary environment variables are missing");
    }
    if (!isConfigured) {
        cloudinary_1.v2.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
        });
        isConfigured = true;
    }
    return cloudinary_1.v2;
}
