import { queryRefundPledge, RefundPledgeQuery } from './generated';
import { getSubgraphClient } from './subgraphClient';

export const getRefundPledge = async (
  commonGoodAddress: string
): Promise<RefundPledgeQuery['pledgeRecord']> => {
  return queryRefundPledge(getSubgraphClient(), {
    variables: { id: commonGoodAddress.toLowerCase() },
  }).then((data) => data.data.pledgeRecord);
};
