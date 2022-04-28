import { CommonGoodUpdateSchema } from './../../schemas/CommonGoodUpdateSchema';
import { BigNumber } from 'ethers';
import { queryCommonGoodProcess } from './generated';
import {
  CommonGoodContract,
  CommonGoodContractState,
  CommonGoodUpdate,
} from '../../types';
import { getSubgraphClient } from './subgraphClient';
import { z } from 'zod';
import {
  addressSchema,
  contractDateSchemaTransformer,
  bigNumberSchemaTransformer,
} from '../../schemas/utils';
import {
  CommonGoodContractSchema,
  CommonGoodContractStateSchema,
} from '../../schemas/CommonGoodSchemas';

export interface GetCommonGoodVariables {
  contractAddress: string;
}

export const CommonGoodContractStateValueSchema = z.union([
  z.literal('ACTIVE'),
  z.literal('SUCCESS'),
  z.literal('FAILED_JUDGE'),
  z.literal('FAILED_TIMEOUT_PROCESS'),
  z.literal('FAILED_TIMEOUT_MIN_PLEDGE'),
]);

const queryCommonGoodProcessQueryResultEventBase = z.object({
  by: addressSchema,
  timestamp: contractDateSchemaTransformer,
});

export const queryCommonGoodProcessQueryResultEventSchema = z.union([
  queryCommonGoodProcessQueryResultEventBase.merge(
    z.object({
      type: z.union([
        z.literal('CREATED'),
        z.literal('VERDICT_SUCCESS'),
        z.literal('VERDICT_FAILURE'),
        z.literal('TIMEOUT_PROCESS'),
        z.literal('TIMEOUT_MIN_PLEDGE'),
      ]),
      pledge: z.null(),
    })
  ),
  queryCommonGoodProcessQueryResultEventBase.merge(
    z.object({
      type: z.union([z.literal('PLEDGE'), z.literal('PLEDGE_WITHDRAWN')]),
      pledge: z.object({
        amount: z.string(),
        pledger: addressSchema,
        withdrawals: z.number(),
      }),
    })
  ),
]);

export const queryCommonGoodProcessQueryResultsSchema = z.object({
  initialiser: addressSchema,
  judge: addressSchema,
  contentId: z.string(),
  minPledge: bigNumberSchemaTransformer,
  minPledgeDueTime: contractDateSchemaTransformer,
  processDueTime: contractDateSchemaTransformer,
  pledgeToken: addressSchema,
  state: CommonGoodContractStateValueSchema,
  totalPledge: bigNumberSchemaTransformer,
  pledgerCount: z.number().int(),
  withdrawnPledgerCount: z.number().int(),
  winner: z.union([z.string(), z.null()]),
  lastUpdateTime: contractDateSchemaTransformer,
  events: z.array(queryCommonGoodProcessQueryResultEventSchema),
});

export const toContract = (
  payload: z.infer<typeof queryCommonGoodProcessQueryResultsSchema>
): CommonGoodContract =>
  CommonGoodContractSchema.parse({
    initialiser: payload.initialiser,
    judge: payload.judge,
    contentId: payload.contentId,
    minPledge: payload.minPledge,
    minPledgeDueTime: payload.minPledgeDueTime,
    processDueTime: payload.processDueTime,
    pledgeToken: payload.pledgeToken,
  });

export const toState = (
  payload: z.infer<typeof queryCommonGoodProcessQueryResultsSchema>
): CommonGoodContractState =>
  CommonGoodContractStateSchema.parse({
    state: payload.state,
    totalPledge: BigNumber.from(payload.totalPledge),
    pledgerCount: payload.pledgerCount,
    withdrawnPledgerCount: payload.withdrawnPledgerCount,
    winner: payload.winner || undefined,
    lastUpdateTime: payload.lastUpdateTime,
  });

export const toUpdates = (
  payload: z.infer<typeof queryCommonGoodProcessQueryResultsSchema>
): CommonGoodUpdate[] =>
  payload.events.map((event) => CommonGoodUpdateSchema.parse(event));

export const getCommonGoodProcess = (
  contractAddress: string
): Promise<{
  contract: CommonGoodContract;
  state: CommonGoodContractState;
  updates: CommonGoodUpdate[];
}> =>
  queryCommonGoodProcess(getSubgraphClient(), {
    variables: { id: contractAddress.toLowerCase() },
    fetchPolicy: 'no-cache',
  })
    .then(({ data: { commonGoodProcess } }) =>
      queryCommonGoodProcessQueryResultsSchema.parse(commonGoodProcess)
    )
    .then((payload) => ({
      contract: toContract(payload),
      state: toState(payload),
      updates: toUpdates(payload),
    }));
