import { PrismaClient } from "@mydb/db";
import { AppError } from "../../errors/AppErrors";
import { AuthInput, loginInput, registerInput, updateProfileInput } from "./loginSchema";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { loginRepo, me } from "./login.repo";
import { mailQueue } from "../../lib/mail.queue";
import { email } from "zod";
import { generateRefreshToken, hashToken } from "./auth.utils";

export async function loginService(prisma: PrismaClient, input: loginInput) {
    const user =await loginRepo.find(prisma, {email:input.email});
    if(!user){
        throw new AppError("Invalid email",401);
    };

    if(user.provider!=="LOCAL"){
        throw new AppError("Please login with Google",400)
    }
    const isPasswordValid=await bcrypt.compare(input.password,user.password||"");
    if(!isPasswordValid){
        throw new AppError("Invalid password",401);
    }
    
    const refreshToken = generateRefreshToken();
    const refreshTokenHash = hashToken(refreshToken)
    await prisma.refreshToken.create({
      data: {
        tokenHash: refreshTokenHash,
        userId: user.id,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });
    
    const token=jwt.sign(
        {sub:user.id,email:user.email,role:user.role},
        process.env.JWT_SECRET!,
        {expiresIn:"15m"}
    );
    return {token,message:"Login successful",refreshToken};
}


export async function googleAuthService(prisma:PrismaClient,data:AuthInput) {
    let user=await prisma.user.findUnique({
        where:{email:data.email},
    })

    if(!user){
        user=await prisma.user.create({
            data:{
                email:data.email,
                name:data.name,
                provider:"GOOGLE",
                providerId:data.googleId,
                isEmailVerified:true
            }
        });
    }

    if(user.provider==="LOCAL" && !user.providerId){
        await prisma.user.update({
            where:{id:user.id},
            data:{
                provider:"GOOGLE",
                providerId:data.googleId,
                isEmailVerified:true,
            }
        })
    }

    const token=jwt.sign(
        {sub:user.id,email:user.email,role:user.role},process.env.JWT_SECRET!,
        {expiresIn:"1h"}
    )

    return {token,message:"Google login successful"}
}


export async function registerService(
  prisma: PrismaClient,
  input: registerInput & { name: string },
  idempotencyKey: string
) {
  let userId: string | null = null;
  let otp: string | null = null;
  let response: any;

  const result = await prisma.$transaction(async (tx) => {
    const cached = await tx.idempotencyKey.findUnique({
      where: { key: idempotencyKey },
    });

    if (cached) {
      return { cached: true, response: cached.responseBody };
    }

    const existingUser = await tx.user.findUnique({
      where: { email: input.email },
    });

    if (existingUser) {
      throw new AppError("Email already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(input.password, 10);
    otp = Math.floor(100000 + Math.random() * 900000).toString();

    const newUser = await tx.user.create({
      data: {
        email: input.email,
        password: hashedPassword,
        name: input.name,
        role: input.role || "CUSTOMER",
        isEmailVerified: false,
      },
    });

    userId = newUser.id;

    await tx.verificationToken.create({
      data: {
        userId: newUser.id,
        token: otp,
        type: "EMAIL_VERIFY",
        expiresAt: new Date(Date.now() + 15 * 60 * 1000),
      },
    });

    response = {
      message: "Registration initiated. Please verify your email.",
      userId: newUser.id,
    };

    await tx.idempotencyKey.create({
      data: {
        key: idempotencyKey,
        endpoint: "/auth/register",
        responseBody: response,
        statusCode: 201,
      },
    });

    return { cached: false, response };
  });
  if (result.cached) {
    return result;
  }

  await mailQueue.add("send-otp", {
    email: input.email,
    otp,
  });

  await mailQueue.add(
    "verification-reminder",
    { userId },
    { delay: 12 * 60 * 60 * 1000 }
  );

  await mailQueue.add(
    "cleaning-unverified",
    { userId },
    { delay: 24 * 60 * 60 * 1000 }
  );

  return result;
}

export async function getMeService(prisma: PrismaClient, userId: string) {
    const user=await me.data(prisma,userId)
    return {message:"UserInfo found",user}
}

export async function updateMeService(prisma:PrismaClient,userId:string,data:updateProfileInput){
    const user=await me.data(prisma,userId);
    if(!user){
        throw new AppError("User not found",404);
    }
    const updated=await me.update(prisma,userId,data)

    return {message:"User Updated Successfully",updated}
}



export async function verifyOtpService(prisma: PrismaClient, userId: string, otp: string) {
  const tokenRecord = await prisma.verificationToken.findFirst({
    where: { userId, token: otp, type: "EMAIL_VERIFY" }
  });

  if (!tokenRecord || tokenRecord.expiresAt < new Date()) {
    throw new AppError("Invalid or expired OTP", 400);
  }

  await prisma.$transaction([
    prisma.user.update({ where: { id: userId }, data: { isEmailVerified: true } }),
    prisma.verificationToken.delete({ where: { id: tokenRecord.id } })
  ]);

  return { message: "Verification successful" };
}


export async function verifyUserService(prisma:PrismaClient,userId:string) {
    const user=await prisma.user.findUnique({
        where:{id:userId},
        select:{
            email:true,
            isEmailVerified: true
        }
    })
    if(!user){
        throw new Error("User not found");
    }

    if (user.isEmailVerified) {
        return { message: "Your email is already verified!", email: user.email };
    }
    const otp=Math.floor(100000+Math.random()*900000).toString();
    const existingOtp=await prisma.verificationToken.findFirst({
        where:{
            userId:userId,
            type:"EMAIL_VERIFY",
            expiresAt:{gt:new Date()}
        }
    })
    if (existingOtp) {
        return { 
            message: "A valid OTP was already sent. Please check your inbox or try again in a few minutes.", 
            email: user.email 
        };
    }
    await prisma.verificationToken.create({
        data:{
            userId:userId,
            token:otp,
            type:"EMAIL_VERIFY",
            expiresAt:new Date(Date.now() +15*60*1000)
        }
    })
    await mailQueue.add("send-otp",{email:user.email,otp})
    return {message:"Verification otp is sent to you email please verify it",email}
}