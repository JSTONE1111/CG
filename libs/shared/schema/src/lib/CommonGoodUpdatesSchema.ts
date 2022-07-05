import { EoaRecordSchema } from './CommonGoodSchemas';
import { z } from 'zod';
import { subgraphDateSchemaTransformer } from './SubgraphTransformers';
export const CommonGoodContractUpdateBaseSchema = z.object({
  by: EoaRecordSchema,
  timestamp: subgraphDateSchemaTransformer,
});

export const CommonGoodPledgeUpdateSchema =
  CommonGoodContractUpdateBaseSchema.merge(
    z.object({
      type: z.union([z.literal('PLEDGE'), z.literal('PLEDGE_WITHDRAWN')]),
      pledge: z.object({
        amount: z.string(),
        pledger: EoaRecordSchema,
        withdrawCount: z.number(),
      }),
    })
  );

export const CommonGoodEoaUpdateSchema =
  CommonGoodContractUpdateBaseSchema.merge(
    z.object({
      type: z.union([
        z.literal('CREATED'),
        z.literal('VERDICT_SUCCESS'),
        z.literal('VERDICT_FAILURE'),
      ]),
    })
  );

export const CommonGoodUpdateSchema = z.union([
  CommonGoodPledgeUpdateSchema,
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
      type: z.literal('ANNOUNCEMENT'),
      message: z.string(),
    })
  ),
]);

export type CommonGoodUpdate = z.infer<typeof CommonGoodUpdateSchema>;

export const PledgeRecordEventsSchema = z.object({
  events: z.array(CommonGoodPledgeUpdateSchema),
});
