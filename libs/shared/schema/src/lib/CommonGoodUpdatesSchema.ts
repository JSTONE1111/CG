import { CommonGoodRecordSchema, EoaRecordSchema } from './CommonGoodSchemas';
import { z } from 'zod';
import { subgraphDateSchemaTransformer } from './SubgraphTransformers'
/**
 * export const EventRecordSchema = z.object({
    id: z.string(),
    type: z.union([
      z.literal('CREATED'),
      z.literal('PLEDGE'),
      z.literal('PLEDGE_WITHDRAWN'),
      z.literal('VERDICT_SUCCESS'),
      z.literal('VERDICT_FAILURE'),
      z.literal('TIMEOUT_PROCESS'),
      z.literal('TIMEOUT_MIN_PLEDGE'),
    ]),
    commonGood: CommonGoodRecordSchema,
    pledge: PledgeRecordSchema,

    by: EoaRecordSchema,
    timestamp: subgraphDateSchemaTransformer,

    commonGoodState: CommonGoodContractStateValueSchema,
    commonGoodTotalPledged: z.number(),
    commonGoodPledgerCount: z.number(),
  });

  export const CommonGoodEventsSchema = z.object({
    events: z.array(EventRecordSchema),
  });

  export type CommonGoodEvents = z.infer<typeof CommonGoodEventsSchema>;

 */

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

export const EoaRecordEventsSchema = z.object({
  events: z.array(
    CommonGoodContractUpdateBaseSchema.merge(
      z.object({
        commonGood: CommonGoodRecordSchema,
        type: z.union([
          z.literal('CREATED'),
          z.literal('VERDICT_SUCCESS'),
          z.literal('VERDICT_FAILURE'),
        ]),
      })
    )
  ),
  founded: z.array(
    CommonGoodContractUpdateBaseSchema.merge(
      z.object({
        type: z.union([
          z.literal('CREATED'),
          z.literal('VERDICT_SUCCESS'),
          z.literal('VERDICT_FAILURE'),
        ]),
        commonGood: CommonGoodRecordSchema,
      })
    )
  ),
  closed: z.array(
    z.object({
      id: z.string(),
      type: z.union([
        z.literal('VERDICT_SUCCESS'),
        z.literal('VERDICT_FAILURE'),
      ]),
      commonGood: CommonGoodRecordSchema,
      by: EoaRecordSchema,
      timestamp: subgraphDateSchemaTransformer,
    })
  ),
});
