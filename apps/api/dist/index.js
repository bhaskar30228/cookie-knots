"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const server_1 = require("./server");
dotenv_1.default.config({ path: "apps/api/.env" });
console.log("API DATABASE_URL =", process.env.DATABASE_URL);
if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is required");
}
if (!process.env.PORT) {
    throw new Error("PORT is required");
}
const app = (0, server_1.buildServer)();
const PORT = Number(process.env.PORT);
async function start() {
    try {
        await app.listen({ port: PORT, host: '0.0.0.0' });
        console.log("Server listening on port", PORT);
    }
    catch (err) {
        app.log.error(err);
        process.exit(1);
    }
}
start();
