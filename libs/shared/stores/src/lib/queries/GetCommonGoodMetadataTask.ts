import {
  CommonGoodMetadata,
  CommonGoodRecord,
} from '@commongood/shared/schema';
import { Pinata } from '@commongood/shared/metadata';

import { QueryTask } from '../QueryTask';
import { getIpfsHashFromBytes32 } from '@commongood/shared/subgraph-utils';

export const getCommonGoodMetadata = async ({
  ipfsGatewayHost,
  record,
}: {
  record: CommonGoodRecord;
  ipfsGatewayHost: string;
}): Promise<CommonGoodMetadata> =>
  Pinata.getMetadata(getIpfsHashFromBytes32(record.CID), ipfsGatewayHost);

export class GetCommonGoodMetadataTask extends QueryTask<
  Awaited<CommonGoodMetadata>,
  Parameters<typeof getCommonGoodMetadata>[0]
> {
  queryFn = getCommonGoodMetadata;
  constructor(variables: Parameters<typeof getCommonGoodMetadata>[0]) {
    super();
    this.variables = variables;
  }
}
