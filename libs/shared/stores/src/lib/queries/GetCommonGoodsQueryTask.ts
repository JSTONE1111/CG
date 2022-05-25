import { queryCommonGoodRecords } from '@commongood/shared/subgraph-client';
import { CommonGoodRecordSchema } from '@commongood/shared/schema';
import { CommonGoodItemStore } from '../CommonGoodItemStore';
import { getSubgraphClient } from './getSubgraphClient';
import { QueryTask } from '../QueryTask';

export const getCommonGoods = async (
  ipfsGatewayHost: string
): Promise<CommonGoodItemStore[]> =>
  queryCommonGoodRecords(getSubgraphClient(), {
    variables: {},
    fetchPolicy: 'no-cache',
  })
    .then(({ data: { commonGoodRecords } }) => commonGoodRecords)
    .then((items) =>
      items.map((item) => {
        const record = CommonGoodRecordSchema.parse(item);
        return new CommonGoodItemStore(record, ipfsGatewayHost);
      })
    );

export class GetCommonGoodsQueryTask extends QueryTask<
  CommonGoodItemStore[],
  Parameters<typeof getCommonGoods>[0]
> {
  queryFn = getCommonGoods;
  constructor(variables: Parameters<typeof getCommonGoods>[0]) {
    super();
    this.variables = variables;
  }
}
