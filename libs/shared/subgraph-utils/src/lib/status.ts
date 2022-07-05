import {
  CommonGoodContractStatus,
  FUND_RAISING,
  FUND_RAISING_TIMED_OUT,
  JUDGE_EVALUATION,
  JUDGE_EVALUATION_TIMED_OUT,
  JUDGE_FAILED_PROJECT,
  JUDGE_APPROVED,
  FUNDS_CLAIMED,
} from '@commongood/shared/schema';

export type CommonGoodRecordStateString =
  | typeof FUND_RAISING
  | typeof FUND_RAISING_TIMED_OUT
  | typeof JUDGE_EVALUATION
  | typeof JUDGE_EVALUATION_TIMED_OUT
  | typeof JUDGE_FAILED_PROJECT
  | typeof JUDGE_APPROVED
  | typeof FUNDS_CLAIMED;

export const toCommonGoodRecordState: Record<
  CommonGoodContractStatus,
  CommonGoodRecordStateString
> = {
  [CommonGoodContractStatus.FUND_RAISING]: FUND_RAISING,
  [CommonGoodContractStatus.FUND_RAISING_TIMED_OUT]: FUND_RAISING_TIMED_OUT,
  [CommonGoodContractStatus.JUDGE_EVALUATION]: JUDGE_EVALUATION,
  [CommonGoodContractStatus.JUDGE_EVALUATION_TIMED_OUT]:
    JUDGE_EVALUATION_TIMED_OUT,
  [CommonGoodContractStatus.JUDGE_FAILED_PROJECT]: JUDGE_FAILED_PROJECT,
  [CommonGoodContractStatus.JUDGE_APPROVED]: JUDGE_APPROVED,
  [CommonGoodContractStatus.FUNDS_CLAIMED]: FUNDS_CLAIMED,
};
// export const
