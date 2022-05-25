import { QueryTask } from '../QueryTask';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import { CommonGoodContract } from '@commongood/contracts';

export class PassVerdictsQueryTask extends QueryTask<
  Awaited<ReturnType<typeof CommonGoodContract.judgeSuccess>>,
  Parameters<typeof CommonGoodContract.judgeSuccess>[0]
> {
  queryFn = CommonGoodContract.judgeSuccess;
}

export class WithdrawPledgeQueryTask extends QueryTask<
  Awaited<ReturnType<typeof CommonGoodContract.withdrawPledge>>,
  Parameters<typeof CommonGoodContract.withdrawPledge>[0]
> {
  queryFn = CommonGoodContract.withdrawPledge;
}
