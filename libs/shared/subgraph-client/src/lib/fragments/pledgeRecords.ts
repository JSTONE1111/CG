import { z } from 'zod';
import {
  bigNumberSchemaTransformer,
  subgraphDateSchemaTransformer,
  EoaRecordSchema,
} from '@commongood/shared/schema';

const commentSchema = z.string().nullable();

export const pledgeHistorySchema = z.array(
  z
    .object({
      id: z.string(),
      timestamp: subgraphDateSchemaTransformer,
      pledged: z
        .object({
          comment: commentSchema,
          amount: bigNumberSchemaTransformer,
          by: EoaRecordSchema,
        })
        .nullable(),
      withdrew: z
        .object({
          comment: commentSchema,
          amountWithdrawn: bigNumberSchemaTransformer,
          by: EoaRecordSchema,
        })
        .nullable(),
    })
    .transform((event) => {
      if (event.pledged) {
        const {
          by: { id: by },
          amount,
          comment,
        } = event.pledged;
        return {
          id: event.id,
          type: 'Pledge',
          amount,
          comment,
          by,
          createdAt: event.timestamp,
        };
      } else {
        const {
          by: { id: by },
          amountWithdrawn: amount,
          comment,
        } = event.withdrew!;
        return {
          id: event.id,
          type: 'Withdraw',
          amount,
          comment,
          by,
          createdAt: event.timestamp,
        };
      }
    })
);
export type PledgeHistory = z.infer<typeof pledgeHistorySchema>;
