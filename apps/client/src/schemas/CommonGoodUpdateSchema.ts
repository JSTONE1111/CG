import { addressSchema } from './utils';
import { z } from 'zod';

export const CommonGoodContractUpdateBaseSchema = z.object({
  by: addressSchema,
  timestamp: z.date(),
});

export const CommonGoodUpdateSchema = z.union([
  CommonGoodContractUpdateBaseSchema.merge(
    z.object({
      type: z.union([z.literal('PLEDGE'), z.literal('PLEDGE_WITHDRAWN')]),
      pledge: z.object({
        amount: z.string(),
        pledger: addressSchema,
        withdrawals: z.number(),
      }),
    })
  ),
  CommonGoodContractUpdateBaseSchema.merge(
    z.object({
      type: z.union([
        z.literal('CREATED'),
        z.literal('VERDICT_SUCCESS'),
        z.literal('VERDICT_FAILURE'),
        z.literal('TIMEOUT_PROCESS'),
        z.literal('TIMEOUT_MIN_PLEDGE'),
      ]),
    })
  ),
  CommonGoodContractUpdateBaseSchema.merge(
    z.object({
      type: z.literal('Announcement'),
      message: z.string(),
    })
  ),
]);
