"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.mailWorker = exports.mailQueue = void 0;
// apps/api/src/lib/mail.queue.ts
const bullmq_1 = require("bullmq");
const nodemailer_1 = __importDefault(require("nodemailer"));
const db_1 = require("@mydb/db");
const prisma = (0, db_1.getPrismaClient)();
const transporter = nodemailer_1.default.createTransport({
    service: "gmail",
    auth: {
        user: "sabunkumar083@gmail.com",
        pass: process.env.GMAIL_APP_PASSWORD,
    },
});
const connection = {
    host: process.env.REDIS_HOST || '127.0.0.1',
    port: Number(process.env.REDIS_PORT) || 6379
};
exports.mailQueue = new bullmq_1.Queue('mail-queue', { connection });
exports.mailWorker = new bullmq_1.Worker('mail-queue', async (job) => {
    console.log(`Worker processing job: ${job.name}`);
    if (job.name === 'send-otp') {
        const { email, otp } = job.data;
        try {
            await transporter.sendMail({
                from: '"Cookie Knots" <sabunkumar083@gmail.com>',
                to: email,
                subject: "Verify your email",
                html: `<strong>Your OTP is: ${otp}</strong>. It expires in 15 minutes.`,
            });
            console.log(`Email sent to ${email}`);
        }
        catch (error) {
            console.error(" Nodemailer Error:", error);
        }
    }
    if (job.name === 'cleaning-unverified') {
        const { userId } = job.data;
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (user && !user.isEmailVerified) {
            await prisma.user.delete({ where: { id: userId } });
        }
    }
}, { connection });
