import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";

export type ZodFastifyInstance = FastifyInstance<
  any,
  any,
  any,
  any,
  ZodTypeProvider
>;

