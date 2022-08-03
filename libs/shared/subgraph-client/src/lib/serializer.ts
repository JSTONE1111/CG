import {
  bigNumberSchema,
  subgraphDateSchemaTransformer,
  zodArrayIgnoreUnknown,
} from '@commongood/shared/schema';
import { z } from 'zod';
import { commonGoodRecordFragmentSchema } from './fragments/commonGoodRecord';
import { pledgeHistorySchema } from './fragments/pledgeRecords';
import { SubgraphQueries } from './types';

export type SerializedSubgraphQueries = ReturnType<
  typeof createSerializeQueries
>;

export const createSerializeQueries = (queries: SubgraphQueries) => ({
  CommonGoodList:
    queries.CommonGoodList &&
    z
      .object({
        commonGoodRecords: zodArrayIgnoreUnknown(
          commonGoodRecordFragmentSchema
        ),
      })
      .transform(({ commonGoodRecords }) => commonGoodRecords)
      .parse(queries.CommonGoodList),
  CommonGoodPage:
    queries.CommonGoodPage &&
    z
      .object({
        commonGoodRecord: commonGoodRecordFragmentSchema,
        pledgeEventRecords: pledgeHistorySchema,
        bundles: z.array(
          z.object({
            id: z.literal('1'),
            ethPrice: z.string().transform((n) => parseFloat(n)),
          })
        ),
      })
      .parse(queries.CommonGoodPage),
  // this is not used:
  PledgesForAddress:
    queries.getEoaRecord &&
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
      .parse(queries.RefundPledge),
  RefundPledge:
    queries.RefundPledge && z.object({}).parse(queries.RefundPledge),
});
