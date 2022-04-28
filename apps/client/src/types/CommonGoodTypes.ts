import { z } from 'zod';
import {
  EOAJudgeSchema,
  PledgeTokenSchema,
  CommonGoodMetadataSchema,
  CommonGoodContractSchema,
  CommonGoodContractStateSchema,
  CommonGoodEventBaseSchema,
  CommonGoodPledgeEventSchema,
  CommonGoodContractLifecycleEventSchema,
  CommonGoodPledgerSchema,
  CommonGoodContractInitialLoadSchema,
} from '../schemas/CommonGoodSchemas';
import { CommonGoodUpdateSchema } from './../schemas/CommonGoodUpdateSchema';

export type EOAJudge = z.infer<typeof EOAJudgeSchema>;

export type Judge = EOAJudge;

export type PledgeToken = z.infer<typeof PledgeTokenSchema>;

export type CommonGoodMetadata = z.infer<typeof CommonGoodMetadataSchema>;

export type CommonGoodContract = z.infer<typeof CommonGoodContractSchema>;

export type CommonGoodContractState = z.infer<
  typeof CommonGoodContractStateSchema
>;

export type CommonGoodEventBase = z.infer<typeof CommonGoodEventBaseSchema>;

export type CommonGoodPledgeEvent = z.infer<typeof CommonGoodPledgeEventSchema>;

export type CommonGoodContractLifecycleEvent = z.infer<
  typeof CommonGoodContractLifecycleEventSchema
>;

export type CommonGoodPledger = z.infer<typeof CommonGoodPledgerSchema>;

export type CommonGoodContractInitialLoad = z.infer<
  typeof CommonGoodContractInitialLoadSchema
>;

export type CommonGoodUpdate = z.infer<typeof CommonGoodUpdateSchema>;
