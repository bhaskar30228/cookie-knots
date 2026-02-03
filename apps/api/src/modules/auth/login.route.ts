import { request } from "node:http";
import { requireAuth } from "../../guards/requireAuth";
import { ZodFastifyInstance } from "../../types/fastify";
import { loginService, registerService } from "./login.service";
import { loginSchema,registerSchema } from "./loginSchema";

export async function loginRoutes(app: ZodFastifyInstance) {
    app.post(
        "/login",
        {
            schema:{
                body:loginSchema
            },
        },
        async(request,reply)=>{
            const login=await loginService(app.prisma,request.body);
            reply.setCookie("auth_token", login.token, {
                httpOnly:true,
                secure:process.env.NODE_ENV==="production",
                sameSite:"lax",
                path:"/",
                maxAge: 60 * 60
            }
            )
            return reply.status(200).send({message:login.message,token:login.token });
        }
    )
    app.post("/register",
    {
        schema:{
            body:registerSchema,
        },
    },
    async(request,reply)=>{
        const register=await registerService(app.prisma,request.body);
        return reply.status(201).send({message:register.message,userId:register.userId});
    }
   )

   app.get("/me",
   {
    preHandler: [requireAuth],
   },
   async(request,reply)=>{
    return reply.status(200).send({user:request.user,authenticated:true});
   }
   )

   app.post("/logout",
        {preHandler:[requireAuth],

        },
        async(request,reply)=>{
            reply.clearCookie("auth_token",{
                path:"/",
                httpOnly:true,
                secure:process.env.NODE_ENV=="production",
                sameSite:"lax"
            })
            return reply.status(200).send({ message: "Logged out successfully" })
        }
   )
}


