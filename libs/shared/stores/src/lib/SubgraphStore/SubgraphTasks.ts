import { getBuiltGraphSDK } from '@commongood/shared/subgraph-client';
import { QueryTask } from '../QueryTask';

const sdk = getBuiltGraphSDK();

type Sdk = typeof sdk;

function handleGraphclientError<T>(data: T) {
  if (!data) {
    throw new Error(`subgraph returned falsy value`);
  }
  const errors =
    typeof data === 'object' &&
    'errors' in (data as unknown as { errors?: any }) &&
    (data as unknown as { errors?: any }).errors;
  if (errors) {
    throw errors;
  }
  return data;
}

export function getTask<K extends keyof Sdk>(key: K): Sdk[K] {
  // @ts-ignore
  return async (...args: Parameters<Sdk[K]>) => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const data = await sdk[key](...args);
    if (!data) {
      throw new Error(`get${key} failed`);
    }
    return data;
  };
}

// TODO: generate this programmatically
const getCommonGoodPage = getTask('CommonGoodPage');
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

const getEoaRecord = async (address: string) =>
  sdk
    .getEoaRecord({ id: address.toLocaleLowerCase() })
    .then(handleGraphclientError)
    .then((data) => {
      console.log('getEoaRecord', data);
      return data;
    });

export class GetEoaRecordTask extends QueryTask<
  Awaited<ReturnType<typeof getEoaRecord>>,
  Parameters<typeof getEoaRecord>[0]
> {
  queryFn = getEoaRecord;
  constructor(variables: Parameters<typeof getEoaRecord>[0]) {
    super();
    this.variables = variables;
  }
}

const getCommonGoodList = getTask('CommonGoodList');
export class GetCommonGoodListTask extends QueryTask<
  Awaited<ReturnType<typeof getCommonGoodList>>,
  Parameters<typeof getCommonGoodList>[0]
> {
  queryFn = getCommonGoodList;
  constructor(variables: Parameters<typeof getCommonGoodList>[0] = {}) {
    super();
    this.variables = variables;
  }
}
