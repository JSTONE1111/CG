import { z } from 'zod';
import { addressSchema } from './utils';
import {
  bigNumberSchemaTransformer,
  subgraphCIDSchema,
} from './SubgraphTransformers';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import { CommonGoodContractStateSchema } from './CommonGoodContractStatus';
import { CommonGoodMetadataSchema } from './CommonGoodMetadataSchema';
import { PledgeTokenSchema } from './CommonGoodPledgeTokenSchema';

export const EoaRecordSchema = z.object({
  id: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),

  pledgeCount: z.number().optional(),
  withdrawCount: z.number().optional(),
  pledgeTotal: bigNumberSchemaTransformer.optional(),
});
