import {z} from 'zod';

export const LoginSchema=z.object({
    email:z.string().email({message:'Invalid email address'}),
    password:z.string().min(6,{message:'Password must be at least 6 characters long'}),
});

export const RegisterSchema=z.object({
    name:z.string(),
    email:z.string().email({message:'Invalid email address'}),
    password:z.string().min(6,{message:'Password must be at least 6 characters long'}),
});

export const AddAddressSchema=z.object({
    userId:z.string(),
    fullName:z.string(),
    phone:z.string(),
    line1:z.string(),
    line2:z.string().optional(),
    city:z.string(),
    state:z.string(),
    postalCode:z.string(),
    country:z.string()
})



export const UpdateUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").optional(),
  email: z.string().email("Invalid email address").optional(),
});



export const VerifyUserInputSchema=z.object({
    userId:z.string(),
    otp:z.string(),
})