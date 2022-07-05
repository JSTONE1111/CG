import { z } from 'zod';
import { omit } from 'lodash';
import {
  addressSchema,
  bigNumberSchemaTransformer,
  subgraphCIDSchema,
  subgraphDateSchemaTransformer,
  CommonGoodMetadataSchema,
  EoaRecordSchema,
  CommonGoodContractStateSchema,
  pledgeTokens,
} from '@commongood/shared/schema';

export const commonGoodRecordFragmentSchema = z
  .object({
    id: z.string(),
    contractAddress: addressSchema,
    initializerAddress: addressSchema,
    operatorAddress: addressSchema,
    judge: EoaRecordSchema,
    metadataCID: subgraphCIDSchema,
    metadataContents: z.string(),
    minPledgeAmount: bigNumberSchemaTransformer,
    fundingDueAt: subgraphDateSchemaTransformer,
    verdictDueAt: subgraphDateSchemaTransformer,
    pledgeTokenAddress: addressSchema,
    state: CommonGoodContractStateSchema,
    raisedAmount: bigNumberSchemaTransformer,
    withdrawnAmount: bigNumberSchemaTransformer,
    balance: bigNumberSchemaTransformer,
    pledgerCount: z.number(),
    withdrawnPledgerCount: z.number(),
    winner: z.union([z.null(), addressSchema]),
    createdAt: subgraphDateSchemaTransformer,
    lastUpdateTime: subgraphDateSchemaTransformer,
  })
  .transform((commonGoodRecord) => {
    const metadata = CommonGoodMetadataSchema.parse(
      JSON.parse(commonGoodRecord.metadataContents)
    );
    return {
      ...omit(commonGoodRecord, ['metadataContents']),
      ...metadata,
      judge: {
        ...commonGoodRecord.judge,
        info: metadata.judge.info,
      },
      pledgeToken:
        pledgeTokens.find(
          (p) => p.address === commonGoodRecord.pledgeTokenAddress
        ) || pledgeTokens[0],
    };
  });

export type CommonGoodRecordFragment = z.infer<
  typeof commonGoodRecordFragmentSchema
>;
