import {
  bigNumberSchema,
  subgraphDateSchemaTransformer,
} from '@commongood/shared/schema';
import { z } from 'zod';
import { commonGoodRecordFragmentSchema } from './fragments/fragments';
import { SubgraphQueries } from './types';

export type SerializedSubgraphQueries = ReturnType<typeof serializeQueries>;

export const serializeQueries = (queries: SubgraphQueries) => ({
  CommonGoodList:
    queries.CommonGoodList &&
    z
      .object({
        commonGoodRecords: z.array(commonGoodRecordFragmentSchema),
      })
      .transform(({ commonGoodRecords }) => commonGoodRecords)
      .parse(queries.CommonGoodList),
  CommonGoodPage:
    queries.CommonGoodPage &&
    z
      .object({
        commonGoodRecord: commonGoodRecordFragmentSchema,
      })
      .transform(({ commonGoodRecord }) => commonGoodRecord)
      .parse(queries.CommonGoodPage),
  PledgesForAddress:
    queries.PledgesForAddress &&
    z
      .object({
        pledgeRecords: z.array(
          z.object({
            id: z.string(),
            raised: bigNumberSchema,
            withdrawnAmount: bigNumberSchema,
            withdrawCount: z.number(),
            commonGood: z.object({
              id: z.string(),
            }),
            events: z.array(
              z.object({
                timestamp: subgraphDateSchemaTransformer,
                pledged: z
                  .object({
                    amount: bigNumberSchema.optional(),
                  })
                  .nullable(),
                withdrew: z
                  .object({
                    amountWithdrawn: bigNumberSchema,
                  })
                  .nullable(),
              })
            ),
          })
        ),
      })
      .parse(queries.PledgesForAddress),
  RefundPledge:
    queries.RefundPledge && z.object({}).parse(queries.RefundPledge),
});
