import { z } from 'zod';
export type ZeroAddress = '0x';

export enum CommonGoodContractStatus {
  FUND_RAISING,
  FUND_RAISING_TIMED_OUT,
  JUDGE_EVALUATION,
  JUDGE_EVALUATION_TIMED_OUT,
  JUDGE_FAILED_PROJECT,
  JUDGE_APPROVED,
  FUNDS_CLAIMED,
}

export const CommonGoodContractStateValueSchema = z.nativeEnum(
  CommonGoodContractStatus
);

export const FUND_RAISING = 'FUND_RAISING';
export const FUND_RAISING_TIMED_OUT = 'FUND_RAISING_TIMED_OUT';
export const JUDGE_EVALUATION = 'JUDGE_EVALUATION';
export const JUDGE_EVALUATION_TIMED_OUT = 'JUDGE_EVALUATION_TIMED_OUT';
export const JUDGE_FAILED_PROJECT = 'JUDGE_FAILED_PROJECT';
export const JUDGE_APPROVED = 'JUDGE_APPROVED';
export const FUNDS_CLAIMED = 'FUNDS_CLAIMED';

export const CommonGoodContractStateSchema = z.union([
  z.literal('FUND_RAISING'),
  z.literal('FUND_RAISING_TIMED_OUT'),
  z.literal('JUDGE_EVALUATION'),
  z.literal('JUDGE_EVALUATION_TIMED_OUT'),
  z.literal('JUDGE_FAILED_PROJECT'),
  z.literal('JUDGE_APPROVED'),
  z.literal('FUNDS_CLAIMED'),
]);
export type CommonGoodContractState = z.infer<
  typeof CommonGoodContractStateSchema
>;
