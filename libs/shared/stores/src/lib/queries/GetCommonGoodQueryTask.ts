import {
  execute,
  CommonGoodPageQuery,
  CommonGoodPageDocument,
} from '@commongood/shared/subgraph-client';
import { ExecutionResult } from 'graphql';

import { QueryTask } from '../QueryTask';

export const getCommonGoodPage = async ({
  contractAddress,
}: {
  contractAddress: string;
}) => {
  const { data }: ExecutionResult<CommonGoodPageQuery> = await execute(
    CommonGoodPageDocument,
    {
      id: contractAddress.toLowerCase(),
      commonGoodId: contractAddress.toLowerCase(),
    }
  );

  if (!data?.commonGoodRecord) {
    throw new Error('getCommonGoodPage failed');
  }

  return data.commonGoodRecord;
};

export class GetCommonGoodQueryTask extends QueryTask<
  Awaited<ReturnType<typeof getCommonGoodPage>>,
  Parameters<typeof getCommonGoodPage>[0]
> {
  queryFn = getCommonGoodPage;
  constructor(variables: Parameters<typeof getCommonGoodPage>[0]) {
    super();
    this.variables = variables;
  }
}
