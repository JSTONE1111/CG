import { z } from 'zod';
import { addressSchema, bigNumberSchema } from './utils';

export const EOAJudgeSchema = z.object({
  type: z.literal('EOA'),
  address: addressSchema,
});

export const JudgeSchema = EOAJudgeSchema;

export const PledgeTokenSchema = z.object({
  address: addressSchema,
  symbol: z.literal('USDC'),
  decimals: z.number(),
});

export const CommonGoodMetadataSchema = z.object({
  title: z.string(),
  description: z.string(),
  objectives: z.string(),
  suggestedPledgeAmounts: z.array(z.string()).length(6),
  initiatorInfo: z.string().optional(),
  projectChannel: z.string().optional(),
  contractToken: PledgeTokenSchema,
  createdAt: z.date(),
});

export const CommonGoodContractSchema = z.object({
  initialiser: z.string(),
  judge: z.string(),
  contentId: z.string(),
  // TODO: convert amounts from contract
  minPledge: bigNumberSchema,
  minPledgeDueTime: z.date(),
  processDueTime: z.date(),
  pledgeToken: addressSchema,
});

export const CommonGoodContractStateValueSchema = z.union([
  z.literal('ACTIVE'),
  z.literal('SUCCESS'),
  z.literal('FAILED_JUDGE'),
  z.literal('FAILED_TIMEOUT_PROCESS'),
  z.literal('FAILED_TIMEOUT_MIN_PLEDGE'),
]);

export const CommonGoodContractStateSchema = z.object({
  state: CommonGoodContractStateValueSchema,
  // TODO: convert amounts from contract
  totalPledge: bigNumberSchema,
  pledgerCount: z.number(),
  withdrawnPledgerCount: z.number(),
  winner: z.string().optional(),
  lastUpdateTime: z.date(),
  // pledgers: z.array(z.string()),
});

export const CommonGoodEventBaseSchema = z.object({
  id: z.string(),
  by: addressSchema,
  timestamp: z.date(),
  commonGoodState: CommonGoodContractStateValueSchema,
  commonGoodTotalPledged: z.number(),
  commonGoodPledges: z.number(),
});

export const CommonGoodPledgeEventSchema = CommonGoodEventBaseSchema.merge(
  z.object({
    type: z.union([z.literal('PLEDGE'), z.literal('PLEDGE_WITHDRAWN')]),
    pledger: addressSchema,
  })
);

export const CommonGoodContractLifecycleEventSchema =
  CommonGoodEventBaseSchema.merge(
    z.object({
      type: z.union([
        z.literal('CREATED'),
        z.literal('VERDICT_SUCCESS'),
        z.literal('VERDICT_FAILURE'),
        z.literal('TIMEOUT_PROCESS'),
        z.literal('TIMEOUT_MIN_PLEDGE'),
      ]),
    })
  );

export const CommonGoodPledgerSchema = z.object({
  address: addressSchema,
  commonGoodId: z.string(),
  events: z.array(CommonGoodPledgeEventSchema),
  amount: z.number(),
  pledges: z.number(),
  withdrawals: z.number(),
});

export const CommonGoodContractInitialLoadSchema =
  CommonGoodContractSchema.merge(CommonGoodContractStateSchema);
