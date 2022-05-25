import { z } from 'zod';
import { addressSchema } from './utils';
import {
  bigNumberSchemaTransformer,
  subgraphCIDSchema,
  subgraphDateSchemaTransformer,
} from './SubgraphTransformers';

export const EoaRecordSchema = z.object({
  id: z.string(),
  createdAt: subgraphDateSchemaTransformer.optional(),
  updatedAt: subgraphDateSchemaTransformer.optional(),

  pledgeCount: z.number().optional(),
  withdrawCount: z.number().optional(),
  pledgeTotal: bigNumberSchemaTransformer.optional(),
});
export type EoaRecord = z.infer<typeof EoaRecordSchema>;

export const CommonGoodContractStateValueSchema = z.union([
  z.literal('ACTIVE'),
  z.literal('SUCCESS'),
  z.literal('FAILED_JUDGE'),
  z.literal('FAILED_TIMEOUT_PROCESS'),
  z.literal('FAILED_TIMEOUT_MIN_PLEDGE'),
]);

export const CommonGoodRecordSchema = z.object({
  id: z.string(),
  contractAddress: addressSchema,
  initialiser: EoaRecordSchema,
  judgeAddress: addressSchema,
  CID: subgraphCIDSchema,
  minPledge: bigNumberSchemaTransformer,
  minPledgeDueTime: subgraphDateSchemaTransformer,
  processDueTime: subgraphDateSchemaTransformer,
  pledgeTokenAddress: addressSchema,
  createdAt: subgraphDateSchemaTransformer,
  lastUpdateTime: subgraphDateSchemaTransformer,
  state: CommonGoodContractStateValueSchema,
  totalPledge: bigNumberSchemaTransformer,
  pledgerCount: z.number(),
  withdrawnPledgerCount: z.number(),
  winner: z.union([z.null(), addressSchema]),
});
export type CommonGoodRecord = z.infer<typeof CommonGoodRecordSchema>;

export const PledgeRecordSchema = z.object({
  id: z.string(),
  pledger: EoaRecordSchema,
  commonGood: CommonGoodRecordSchema,
  amount: bigNumberSchemaTransformer,
  pledges: z.number(),
  withdrawCount: z.number(),
});

export const CommonGoodPledgesSchema = z.object({
  pledges: z.array(PledgeRecordSchema),
});

export const EoaRecordPledgesSchema = z.object({
  pledges: z.array(PledgeRecordSchema),
});

export const EoaRecordFoundedSchema = z.object({
  founded: z.array(CommonGoodRecordSchema),
});

export const VerdictEventRecordSchema = z.object({
  id: z.string(),
  type: z.literal('VerdictEventRecordType'),
  commonGood: CommonGoodRecordSchema,
  by: EoaRecordSchema,
  timestamp: subgraphDateSchemaTransformer,
});

export const EoaRecordClosed = z.object({
  closed: z.array(VerdictEventRecordSchema),
});
