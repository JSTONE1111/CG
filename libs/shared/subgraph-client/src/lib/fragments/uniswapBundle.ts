import { z } from 'zod';

export const uniswapBundleSchema = z.array(
  z.object({
    id: z.literal('1'),
    ethPrice: z.string().transform((n) => parseFloat(n)),
  })
);
