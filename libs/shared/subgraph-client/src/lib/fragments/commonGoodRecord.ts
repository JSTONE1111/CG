import {
  MILESTONE_STATUS_UPCOMING,
  MILESTONE_STATUS_ACTIVE,
  MILESTONE_STATUS_FAILED,
  MILESTONE_STATUS_SUCCEEDED,
} from '@commongood/shared/subgraph-utils';
import { z } from 'zod';
import omit from 'lodash/omit';
import merge from 'lodash/merge';
import {
  addressSchema,
  bigNumberSchemaTransformer,
  subgraphCIDSchema,
  subgraphDateSchemaTransformer,
  commonGoodMetadataSchema,
  EoaRecordSchema,
  CommonGoodContractStateSchema,
  subgraphTimeIntervalSchemaTransformer,
} from '@commongood/shared/schema';
import { MilestoneRecordStatus } from '../../../.graphclient';

// MilestoneRecordStatus from '../../../.graphclient';
export const commonGoodMilestoneStatusSchema = z.union([
  z.literal(MILESTONE_STATUS_UPCOMING),
  z.literal(MILESTONE_STATUS_ACTIVE),
  z.literal(MILESTONE_STATUS_FAILED),
  z.literal(MILESTONE_STATUS_SUCCEEDED),
]);

export type MilestoneStatus = MilestoneRecordStatus;

const commonGoodRecordMetadataSchema = z.string().transform((payload) => {
  const record = JSON.parse(payload);
  const metadata = {
    ...record,
    photos: new Map(record.photos),
    links: new Map(record.links),
  };
  console.log({ metadata, record, payload });
  return commonGoodMetadataSchema.parse(metadata);
});

export const commonGoodRecordFragmentSchema = z
  .object({
    id: z.string(),
    contractAddress: addressSchema,
    initializerAddress: addressSchema,
    teamAddress: addressSchema,
    adminAddresses: z.array(EoaRecordSchema),
    metadataCID: subgraphCIDSchema,
    metadataContents: commonGoodRecordMetadataSchema,
    state: CommonGoodContractStateSchema,
    currentMilestoneStartDate: subgraphDateSchemaTransformer,
    lastMilestoneEndDate: subgraphDateSchemaTransformer,
    raisedAmount: bigNumberSchemaTransformer,
    withdrawnAmount: bigNumberSchemaTransformer,
    balance: bigNumberSchemaTransformer,
    claimedAmount: bigNumberSchemaTransformer,
    pledgerCount: z.number(),
    withdrawnPledgerCount: z.number(),
    createdAt: subgraphDateSchemaTransformer,
    lastUpdateTime: subgraphDateSchemaTransformer,
    milestones: z.array(
      z.object({
        id: z.string(),
        index: z.number().int(),
        startDate: subgraphDateSchemaTransformer,
        duration: subgraphTimeIntervalSchemaTransformer,
        minRaisedAmount: bigNumberSchemaTransformer,
        fundReleaseAmount: bigNumberSchemaTransformer,
        CID: subgraphCIDSchema,
        status: commonGoodMilestoneStatusSchema,
      })
    ),
  })
  .transform((commonGoodRecord) => {
    const milestones = merge(
      commonGoodRecord.milestones,
      commonGoodRecord.metadataContents.milestones
    );
    return {
      ...commonGoodRecord.metadataContents,
      ...omit(commonGoodRecord, ['metadataContents']),
      milestones,
    };
  });

export type CommonGoodRecordFragment = z.infer<
  typeof commonGoodRecordFragmentSchema
>;
