import { PrismaClient } from "@mydb/db";
import { AppError } from "../../errors/AppErrors";
import { loginInput, registerInput, updateProfileInput } from "./loginSchema";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { loginRepo, me } from "./login.repo";

export async function loginService(prisma: PrismaClient, input: loginInput) {
    const user =await loginRepo.find(prisma, {email:input.email});
    if(!user){
        throw new AppError("Invalid email",401);
    }
    const isPasswordValid=await bcrypt.compare(input.password,user.password||"");
    if(!isPasswordValid){
        throw new AppError("Invalid password",401);
    }
    
    const token=jwt.sign(
        {sub:user.id,email:user.email,role:user.role},
        process.env.JWT_SECRET!,
        {expiresIn:"1h"}
    );
    return {token,message:"Login successful"};
}

export async function registerService(prisma: PrismaClient, input: registerInput & {name:string}) {
    const existingUser=await loginRepo.find(prisma,{email:input.email});
    if(existingUser){
        throw new AppError("Email already exists",409);
        
    } 
    const hashedPassword=await bcrypt.hash(input.password,10);
    const newUser=await prisma.user.create({
        data:{
            email:input.email,
            password:hashedPassword,
            name:input.name,
            role:input.role||"CUSTOMER",
        }
    });
    return {message:"Registration successful",userId:newUser.id};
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