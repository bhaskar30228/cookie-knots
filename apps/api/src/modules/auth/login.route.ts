import { OAuth2Client } from "google-auth-library";
import { AppError } from "../../errors/AppErrors";
import { requireAuth } from "../../guards/requireAuth";
import { ZodFastifyInstance } from "../../types/fastify";
import { getMeService, loginService, registerService, updateMeService, verifyOtpService, verifyUserService } from "./login.service";
import { loginSchema, registerHeadersSchema, registerSchema, UpdateUserSchema } from "./loginSchema";
import jwt from "jsonwebtoken";
import { email } from "zod";
import { generateRefreshToken, hashToken } from "./auth.utils";
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export async function loginRoutes(app: ZodFastifyInstance) {

  app.post("/verify-otp", {
    config: {
      rateLimit: {
        max: 5, timeWindow: '1 minute',
        errorResponseBuilder: () => ({
          statusCode: 429,
          message: "Too many failed attempts. Please wait a minute before trying again."
        })
      },
    }
  }, async (request, reply) => {
    const { userId, otp } = request.body as { userId: string, otp: string };
    const result = await verifyOtpService(app.prisma, userId, otp);
    return reply.status(200).send({ message: result });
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
        maxAge: 15 * 60
      });

      reply.setCookie("refresh_token", login.refreshToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: true,
        maxAge: 7 * 24 * 60 * 60
      });
      return reply.status(200).send({ message: login.message, token: login.token });
    }
  )
  app.post("/register",
    {
      schema: {
        body: registerSchema,
        headers:registerHeadersSchema
      },
    },
    async (request, reply) => {
      const key = request.headers["idempotency-key"] as string;
       const existing = await app.prisma.idempotencyKey.findUnique({
      where: { key },
    });
    if (existing) {
      return reply
        .status(existing.statusCode)
        .send(existing.responseBody);
    }
      const register = await registerService(app.prisma, request.body,key);
      return reply.status(201).send(register.response);
    }
  ),
    app.get("/google", async (_, reply) => {
      const params = new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID!,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI!,
        response_type: "code",
        scope: "openid email profile",
        prompt: "select_account",
      });
      console.log("Redirect URI being sent:", process.env.GOOGLE_REDIRECT_URI);

      reply.redirect(
        `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
      );
    });



  app.get("/google/callback", async (req, reply) => {
    const { code } = req.query as { code?: string }

    if (!code) {
      return reply.status(400).send({ message: "Missing authorization code" });
    }

    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "Content-type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        code,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI!,
        grant_type: "authorization_code",
      })
    })

    if (!tokenRes.ok) {
      const err = await tokenRes.text();
      throw new AppError("Failed to exchange google code" + err)
    }

    const tokenData = await tokenRes.json();
    const { id_token } = tokenData;

    const ticket = await googleClient.verifyIdToken({
      idToken: id_token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload?.email) {
      throw new AppError("Invalid Google token payload", 400);
    }

    const name =
      payload.name ??
      payload.given_name ??
      payload.email.split("@")[0];


    let user = await app.prisma.user.findUnique({
      where: { email: payload.email },
    });

    if (!user) {
      user = await app.prisma.user.create({
        data: {
          email: payload.email,
          name,
          provider: "GOOGLE",
          providerId: payload.sub,
          isEmailVerified: true,
        },
      });
    }

    const jwtToken = jwt.sign(
      { sub: user.id, role: user.role, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "15m" }
    );

    const refreshToken = generateRefreshToken();
    const refreshTokenHash = hashToken(refreshToken);

    await app.prisma.refreshToken.create({
      data: {
        tokenHash: refreshTokenHash,
        userId: user.id,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });


    reply.setCookie("auth_token", jwtToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60,
    });

    reply.setCookie("refresh_token", refreshToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: true,
      maxAge: 7 * 24 * 60 * 60
    });

    reply.redirect(process.env.FRONTEND_URL!);
  })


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
          updatedUser: updatedUser.updated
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
      const userId = request.user?.sub;
      await app.prisma.refreshToken.deleteMany({
        where: { userId },
      });
      reply.clearCookie("auth_token", {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV == "production",
        sameSite: "lax"
      })

      reply.clearCookie("refresh_token", {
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
      preHandler: [requireAuth],
    },
    async (request, reply) => {
      try {
        const userId = request.user?.sub

        if (!userId) {
          return reply.status(401).send({ message: "Unauthorized: No user ID found" })
        }
        const verify = await verifyUserService(app.prisma, userId);

        return reply.status(201).send({
          message: verify.message,
          data: verify.email
        })
      } catch (error) {
        reply.status(500).send({ message: "Internal server error during verify" });
      }
    }
  )

  app.post("/refresh", async (req, reply) => {
    const refreshToken = req.cookies.refresh_token;

    if (!refreshToken) {
      return reply.status(401).send({ message: "No refresh token" });
    }

    const hashed = hashToken(refreshToken);

    const tokenInDb = await app.prisma.refreshToken.findFirst({
      where: {
        tokenHash: hashed,
        expiresAt: { gt: new Date() },
      },
      include: { user: true },
    });

    if (!tokenInDb) {
      return reply.status(401).send({ message: "Invalid refresh token" });
    }

    await app.prisma.refreshToken.delete({
      where: { id: tokenInDb.id },
    });

    const newRefreshToken = generateRefreshToken();
    const newHash = hashToken(newRefreshToken);

    await app.prisma.refreshToken.create({
      data: {
        tokenHash: newHash,
        userId: tokenInDb.userId,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    const newAccessToken = jwt.sign(
      { sub: tokenInDb.userId, role: tokenInDb.user.role, email: tokenInDb.user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "15m" }
    );

    reply.setCookie("access_token", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60,
    });

    reply.setCookie("refresh_token", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/auth/refresh",
      maxAge: 7 * 24 * 60 * 60,
    });

    return reply.send({ success: true });
  });
}
