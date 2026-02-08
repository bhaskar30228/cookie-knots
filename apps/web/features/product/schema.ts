import { z } from 'zod';

export const getProductByIdSchema = {
  params: z.object({
    id: z.string().uuid(),
  }),
};
