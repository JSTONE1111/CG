import { QueryTask } from '../QueryTask';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import { CommonGoodContractCalls } from '@commongood/contracts';

export class PassVerdictsQueryTask extends QueryTask<
  Awaited<ReturnType<typeof CommonGoodContractCalls.judgeVerdict>>,
  Parameters<typeof CommonGoodContractCalls.judgeVerdict>[0]
> {
  queryFn = CommonGoodContractCalls.judgeVerdict;
}

export class WithdrawPledgeQueryTask extends QueryTask<
  Awaited<ReturnType<typeof CommonGoodContractCalls.withdrawPledge>>,
  Parameters<typeof CommonGoodContractCalls.withdrawPledge>[0]
> {
  queryFn = CommonGoodContractCalls.withdrawPledge;
}

export class AnnounceQueryTask extends QueryTask<
  Awaited<ReturnType<typeof CommonGoodContractCalls.announce>>,
  Parameters<typeof CommonGoodContractCalls.announce>[0]
> {
  queryFn = CommonGoodContractCalls.announce;
}

export class UpdateMetadataQueryTask extends QueryTask<
  Awaited<ReturnType<typeof CommonGoodContractCalls.setMetadata>>,
  Parameters<typeof CommonGoodContractCalls.setMetadata>[0]
> {
  queryFn = CommonGoodContractCalls.setMetadata;
}

export class ClaimQueryTask extends QueryTask<
  Awaited<ReturnType<typeof CommonGoodContractCalls.claim>>,
  Parameters<typeof CommonGoodContractCalls.claim>[0]
> {
  queryFn = CommonGoodContractCalls.claim;
}
