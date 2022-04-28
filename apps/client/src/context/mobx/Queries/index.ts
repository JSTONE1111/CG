import { QueryTask } from '../QueryTask';
import {
  CommonGoodContract,
  JudgeSuccessVariables,
  PledgeVariables,
  ContractTransactionBaseVariables,
} from '../CommonGoodContract';
import { getCommonGood, GetCommonGoodVariables } from '../../../api';
import { ObservableCommonGood } from '../Models';

export class GetCommonGoodQueryTask extends QueryTask<
  Awaited<ObservableCommonGood>,
  GetCommonGoodVariables
> {
  queryFn = (variables: GetCommonGoodVariables) =>
    getCommonGood(variables).then((data) => new ObservableCommonGood(data));
}

export class PassVerdictsQueryTask extends QueryTask<
  Awaited<ReturnType<typeof CommonGoodContract.judgeSuccess>>,
  JudgeSuccessVariables
> {
  queryFn = (variables: JudgeSuccessVariables) =>
    CommonGoodContract.judgeSuccess(variables);
}

export class PledgeQueryTask extends QueryTask<
  Awaited<ReturnType<typeof CommonGoodContract.pledge>>,
  PledgeVariables
> {
  queryFn = (variables: PledgeVariables) =>
    CommonGoodContract.pledge(variables);
}

export class WithdrawPledgeQueryTask extends QueryTask<
  Awaited<ReturnType<typeof CommonGoodContract.pledge>>,
  ContractTransactionBaseVariables
> {
  queryFn = (variables: ContractTransactionBaseVariables) =>
    CommonGoodContract.withdrawPledge(variables);
}
