"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginService = loginService;
exports.registerService = registerService;
exports.getMeService = getMeService;
exports.updateMeService = updateMeService;
const AppErrors_1 = require("../../errors/AppErrors");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const login_repo_1 = require("./login.repo");
async function loginService(prisma, input) {
    const user = await login_repo_1.loginRepo.find(prisma, { email: input.email });
    if (!user) {
        throw new AppErrors_1.AppError("Invalid email", 401);
    }
    const isPasswordValid = await bcrypt_1.default.compare(input.password, user.password || "");
    if (!isPasswordValid) {
        throw new AppErrors_1.AppError("Invalid password", 401);
    }
    const token = jsonwebtoken_1.default.sign({ sub: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });
    return { token, message: "Login successful" };
}
async function registerService(prisma, input) {
    const existingUser = await login_repo_1.loginRepo.find(prisma, { email: input.email });
    if (existingUser) {
        throw new AppErrors_1.AppError("Email already exists", 409);
    }
    const hashedPassword = await bcrypt_1.default.hash(input.password, 10);
    const newUser = await prisma.user.create({
        data: {
            email: input.email,
            password: hashedPassword,
            name: input.name,
            role: input.role || "CUSTOMER",
        }
    });
    return { message: "Registration successful", userId: newUser.id };
}
async function getMeService(prisma, userId) {
    const user = await login_repo_1.me.data(prisma, userId);
    return { message: "UserInfo found", user };
}
async function updateMeService(prisma, userId, data) {
    const user = await login_repo_1.me.data(prisma, userId);
    if (!user) {
        throw new AppErrors_1.AppError("User not found", 404);
    }
    const updated = await login_repo_1.me.update(prisma, userId, data);
    return { message: "User Updated Successfully", updated };
}
