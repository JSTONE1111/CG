import { queryCommonGoodRecord } from '@commongood/shared/subgraph-client';
import { getSubgraphClient } from './getSubgraphClient';
import { Pinata } from '@commongood/shared/metadata';
import { ObservableCommonGood } from '@commongood/shared/models';
import {
  CommonGoodUpdateSchema,
  CommonGoodRecordSchema,
} from '@commongood/shared/schema';

import { QueryTask } from '../QueryTask';
import { getIpfsHashFromBytes32 } from '@commongood/shared/subgraph-utils';

/*
  conversion between
  {
    id: payload.id,
    initialiser: payload.initialiser,
    judgeAddress: payload.judgeAddress,
    CID: payload.CID,
    minPledge: payload.minPledge,
    minPledgeDueTime: payload.minPledgeDueTime,
    processDueTime: payload.processDueTime,
    pledgeTokenAddress: payload.pledgeTokenAddress,
    contractAddress: payload.contractAddress,
    createdAt: payload.createdAt,
    lastUpdateTime: payload.lastUpdateTime,
    state: payload.state,
    totalPledge: payload.totalPledge,
    pledgerCount: payload.pledgerCount,
    withdrawnPledgerCount: payload.withdrawnPledgerCount,
    winner: payload.winner,
}
*/
export const getCommonGood = async ({
  contractAddress,
  ipfsGatewayHost,
}: {
  contractAddress: string;
  ipfsGatewayHost: string;
}): Promise<ObservableCommonGood> =>
  new ObservableCommonGood(
    await queryCommonGoodRecord(getSubgraphClient(), {
      variables: { id: contractAddress.toLowerCase() },
      fetchPolicy: 'no-cache',
    })
      .then((response) => response.data)
      .then(async (data) => ({
        record: CommonGoodRecordSchema.parse(data.commonGoodRecord),
        updates: data.eventRecords.map((event) =>
          CommonGoodUpdateSchema.parse(event)
        ),
        metadata: await Pinata.getMetadata(
          getIpfsHashFromBytes32(data.commonGoodRecord!.CID),
          ipfsGatewayHost
        ),
      }))
  );

export class GetCommonGoodQueryTask extends QueryTask<
  Awaited<ObservableCommonGood>,
  Parameters<typeof getCommonGood>[0]
> {
  queryFn = getCommonGood;
}
