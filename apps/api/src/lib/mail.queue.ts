// apps/api/src/lib/mail.queue.ts
import { Queue, Worker } from "bullmq";
import nodemailer from "nodemailer";
import { getPrismaClient } from "@mydb/db";

const prisma = getPrismaClient();

// 1. Create the Transporter using Gmail
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "sabunkumar083@gmail.com", 
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

const connection = { host: '127.0.0.1', port: 6379 };
export const mailQueue = new Queue('mail-queue', { connection });

export const mailWorker = new Worker('mail-queue', async (job) => {
  console.log(`👷 Worker processing job: ${job.name}`);

  if (job.name === 'send-otp') {
    const { email, otp } = job.data;
    
    try {
      await transporter.sendMail({
        from: '"Cookie Knots" <sabunkumar083@gmail.com>',
        to: email,
        subject: "Verify your email",
        html: `<strong>Your OTP is: ${otp}</strong>. It expires in 15 minutes.`,
      });
      console.log(`✅ Email sent to ${email}`);
    } catch (error) {
      console.error("❌ Nodemailer Error:", error);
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