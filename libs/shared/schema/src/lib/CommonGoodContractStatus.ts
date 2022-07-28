import { z } from 'zod';
import {
  COMMONGOOD_STATUS_ACTIVE,
  COMMONGOOD_STATS_FAILED,
  COMMONGOOD_STATS_SUCCEEDED,
} from '@commongood/shared/subgraph-utils';
export type ZeroAddress = '0x';

export enum CommonGoodContractStatus {
  ACTIVE,
  FAILED,
  SUCCEEDED,
}

export const CommonGoodContractStateValueSchema = z.nativeEnum(
  CommonGoodContractStatus
);

export const CommonGoodContractStateSchema = z.union([
  z.literal(COMMONGOOD_STATUS_ACTIVE),
  z.literal(COMMONGOOD_STATS_FAILED),
  z.literal(COMMONGOOD_STATS_SUCCEEDED),
]);
export type CommonGoodContractState = z.infer<
  typeof CommonGoodContractStateSchema
>;
