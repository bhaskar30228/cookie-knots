// apps/api/src/lib/mail.queue.ts
import { Queue, Worker } from "bullmq";
import nodemailer from "nodemailer";
import { getPrismaClient } from "@mydb/db";

const prisma = getPrismaClient();
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "sabunkumar083@gmail.com",
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

const connection = {
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: Number(process.env.REDIS_PORT) || 6379,
  password: process.env.REDIS_PASSWORD,
};

export const mailQueue = new Queue('mail-queue', { connection });


export const mailWorker = new Worker('mail-queue', async (job) => {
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
    } catch (error) {
      console.error(" Nodemailer Error:", error);
    }
  }

  if (job.name === "daily-token-cleanup") {
    const deleted = await prisma.verificationToken.deleteMany({
      where: {
        expiresAt: {
          lt: new Date(),
        },
      },
    });

    console.log(` Cleanup: Removed ${deleted.count} expired tokens.`);
    
  }

  if (job.name === 'cleaning-unverified') {
    const { userId } = job.data;
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (user && !user.isEmailVerified) {
      await prisma.user.delete({ where: { id: userId } });
    }
  }

  if (job.name === "verification-reminder") {
    const { userId } = job.data;
    const user = await prisma.user.findUnique({
      where: { id: userId },
    })
    if (user && !user.isEmailVerified) {
      await transporter.sendMail({
        from: "sabunkumar083@gmail.com",
        to: user.email,
        subject: "Don't forger to verify",
        html: `<p>Hi ${user.name}, your account is almost ready. Please verify your email within the next 12 hours or your account will be removed.</p>`
      })
    }
  }

}, { connection ,    concurrency: 5, });


export const idepotentKeyQueue = new Queue("idepotent-queue", {
  connection
})

export const idempotencyQueue = new Queue("idempotency-cleanup", {
  connection,
});

export const idempotencyWorker = new Worker(
  "idempotency-cleanup",
  async (job) => {
    if (job.name !== "clean-idempotency") return;

    const cutoff = new Date(
      Date.now() - 24 * 60 * 60 * 1000
    );

    const deleted = await prisma.idempotencyKey.deleteMany({
      where: {
        createdAt: {
          lt: cutoff,
        },
      },
    });

    console.log(
      `Idempotency cleanup: removed ${deleted.count} expired keys`
    );
  },
  { connection ,    concurrency: 1,}
);


export async function setupCronJobs() {
  await mailQueue.add(
    "daily-token-cleanup",
    {},
    {
      repeat: {
        pattern: "0 0 * * *",
      },
    }
  );
  await idempotencyQueue.add(
    "clean-idempotency",
    {},
    {
      repeat: {
        pattern: "0 0 * * *", // every day at midnight
      },
    }
  );
}