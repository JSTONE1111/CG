import { sdk } from '@commongood/shared/subgraph-client';

import { QueryTask } from '../QueryTask';

export const getCommonGoodPage = async ({
  contractAddress,
}: {
  contractAddress: string;
}) => {
  const data = await sdk.CommonGoodPage({
    id: contractAddress.toLowerCase(),
    commonGoodId: contractAddress.toLowerCase(),
  });

  if (!data) {
    throw new Error('getCommonGoodPage failed');
  }

  return data;
};

export class GetCommonGoodPageTask extends QueryTask<
  Awaited<ReturnType<typeof getCommonGoodPage>>,
  Parameters<typeof getCommonGoodPage>[0]
> {
  queryFn = getCommonGoodPage;
  constructor(variables: Parameters<typeof getCommonGoodPage>[0]) {
    super();
    this.variables = variables;
  }
}
