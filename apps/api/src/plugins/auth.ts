import fp from "fastify-plugin";
import jwt from "jsonwebtoken";
export interface AuthUser {
  sub: string;
  email: string;
  role: "ADMIN" | "CUSTOMER";
}

export const authPlugin=fp(async (app)=>{
    app.decorateRequest("user",undefined);
    app.addHook("preHandler",async(request)=>{
        const token=request.cookies?.auth_token;
        if(!token){
           return ;
        }
        try{
            const payload=jwt.verify(token,process.env.JWT_SECRET!) as AuthUser
            request.user=payload;
        }
        catch{
            request.user = undefined;
        }
    });
});