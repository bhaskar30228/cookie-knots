import { requireAuth } from "../../guards/requireAuth";
import { ZodFastifyInstance } from "../../types/fastify";
import { getMeService, googleAuthService, loginService, registerService, updateMeService, verifyOtpService, verifyUserService } from "./login.service";
import { googleAuthSchema, loginSchema, registerSchema, UpdateUserSchema } from "./loginSchema";

export async function loginRoutes(app: ZodFastifyInstance) {

  app.post("/verify-otp", {
    config: {
      rateLimit: { max: 5, timeWindow: '1 minute',
        errorResponseBuilder: () => ({
        statusCode: 429,
        message: "Too many failed attempts. Please wait a minute before trying again."
      })
       },
    }
  }, async (request, reply) => {
    const { userId, otp } = request.body as { userId: string, otp: string };
    const result = await verifyOtpService(app.prisma, userId, otp);
    return reply.status(200).send({message:result});
  });
  app.post(
    "/login",
    {
      schema: {
        body: loginSchema
      },
    },
    async (request, reply) => {
      const login = await loginService(app.prisma, request.body);
      reply.setCookie("auth_token", login.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production" ? true : false,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60
      }
      )
      return reply.status(200).send({ message: login.message, token: login.token });
    }
  )
  app.post("/register",
    {
      schema: {
        body: registerSchema,
      },
    },
    async (request, reply) => {
      const register = await registerService(app.prisma, request.body);
      return reply.status(201).send({ message: register.message, userId: register.userId });
    }
  ),
  app.post("/google",
  {
    schema:{
      body:googleAuthSchema
    }
  },
  async(request,reply)=>{
    const {email,name,googleId}=request.body
    const result=await googleAuthService(app.prisma,{email,name,googleId})

    reply.setCookie("auth_token",result.token,{
      httpOnly:true,
      secure: process.env.NODE_ENV === "production" ? true : false,
      sameSite:"lax",
      path:"/",
      maxAge:60*60
    })
    return reply.status(200).send(result)
  }
  )

  app.get("/me",
    {
      preHandler: [requireAuth],
    },
    async (request, reply) => {
      try {
        if (!request.user || !request.user.sub) {
          return reply.status(401).send({ message: "Token payload missing user ID" });
        }
        const user = await getMeService(app.prisma, request.user!.sub);
        return reply.status(200).send({
          user,
          authenticated: true
        });
      } catch (error) {
        return reply.status(404).send({
          message: "User not found",
          authenticated: false
        });
      }
    }
  );

  app.put("/me/profile",
  {
    preHandler: [requireAuth],
    schema: {
      body: UpdateUserSchema
    }
  },
  async (request, reply) => {
    try {
      const userId = request.user?.sub;

      if (!userId) {
        return reply.status(401).send({ message: "Unauthorized: No user ID found" });
      }

      const updatedUser = await updateMeService(app.prisma, userId, request.body);

      return reply.status(200).send({
        message: updatedUser.message,
        updatedUser:updatedUser.updated
      });
    } catch (error) {
      app.log.error(error); 
      return reply.status(500).send({ message: "Internal server error during update" });
    }
  }
);

  app.post("/logout",
    {
      preHandler: [requireAuth],

    },
    async (request, reply) => {
      reply.clearCookie("auth_token", {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV == "production",
        sameSite: "lax"
      })
      return reply.status(200).send({ message: "Logged out successfully" })
    }
  )

  app.post("/verify-user",
    {
      preHandler:[requireAuth],
    },
    async (request,reply)=>{
      try{
        const userId=request.user?.sub

        if(!userId){
          return reply.status(401).send({message:"Unauthorized: No user ID found"})
        }
        const verify=await verifyUserService(app.prisma,userId);

        return reply.status(201).send({
          message:verify.message,
          data:verify.email
        })
      }catch(error){
        reply.status(500).send({ message: "Internal server error during verify" });
      }
    }
  )
}


