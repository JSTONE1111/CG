import {
  bigNumberSchemaTransformer,
  subgraphDateSchemaTransformer,
} from '@commongood/shared/schema';
import { z } from 'zod';

export const pledgeRecordSchema = z.object({
  id: z.string(),
  raised: bigNumberSchemaTransformer,
  balance: bigNumberSchemaTransformer,
  withdrawnAmount: bigNumberSchemaTransformer,
  withdrawCount: z.number(),
  commonGood: z.object({
    id: z.string(),
  }),
});

export const eoaRecordSchema = z.object({
  withdrewCount: z.number(),
  claimedCount: z.number(),
  teamFailedCount: z.number(),
  teamSucceededCount: z.number(),
  updatesCount: z.number(),
  createdAt: subgraphDateSchemaTransformer,
  pledges: z.array(pledgeRecordSchema),
});
