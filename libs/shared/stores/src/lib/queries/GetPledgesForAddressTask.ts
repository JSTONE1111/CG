import { getBuiltGraphSDK } from '@commongood/shared/subgraph-client';
import { QueryTask } from '../QueryTask';

const sdk = getBuiltGraphSDK();
export const getPledgesForAddress = async (address: string) => {
  return sdk.PledgesForAddress({ address }).then((data) => data.pledgeRecords);
};

export class GetPledgesForAddressTask extends QueryTask<
  Awaited<ReturnType<typeof getPledgesForAddress>>,
  Parameters<typeof getPledgesForAddress>[0]
> {
  queryFn = getPledgesForAddress;
}
