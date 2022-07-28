import { sdk } from '@commongood/shared/subgraph-client';
import { QueryTask } from '../QueryTask';

export const getPledgesForAddress = async (address: string) => {
  return await sdk
    .getEoaRecord({
      id: address.toLocaleLowerCase(),
    })
    .then((data) => {
      return data.eoaRecord;
    });
};

export class GetEoaRecordTask extends QueryTask<
  Awaited<ReturnType<typeof getPledgesForAddress>>,
  Parameters<typeof getPledgesForAddress>[0]
> {
  queryFn = getPledgesForAddress;
}
