import { gql } from '@apollo/client';
import * as ApolloReactCommon from '@commongood/shared/data-access-subgraph/apollo';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>;
};
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>;
};
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  BigDecimal: any;
  BigInt: any;
  Bytes: any;
};

export type Block_Height = {
  hash?: InputMaybe<Scalars['Bytes']>;
  number?: InputMaybe<Scalars['Int']>;
  number_gte?: InputMaybe<Scalars['Int']>;
};

export type CommonGoodProcess = {
  __typename?: 'CommonGoodProcess';
  contentId: Scalars['Bytes'];
  contractAddress: Scalars['Bytes'];
  factory: Factory;
  id: Scalars['ID'];
  initialiser: Scalars['Bytes'];
  judge: Scalars['Bytes'];
  lastUpdateTime: Scalars['BigInt'];
  minPledge: Scalars['BigInt'];
  minPledgeDueTime: Scalars['BigInt'];
  pledgeToken: Scalars['Bytes'];
  pledges?: Maybe<Array<PledgeCg>>;
  processDueTime: Scalars['BigInt'];
  status: Scalars['String'];
  totalPledge: Scalars['BigInt'];
  winner?: Maybe<Scalars['Bytes']>;
};

export type CommonGoodProcessPledgesArgs = {
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeCg_OrderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  skip?: InputMaybe<Scalars['Int']>;
  where?: InputMaybe<PledgeCg_Filter>;
};

export type CommonGoodProcess_Filter = {
  contentId?: InputMaybe<Scalars['Bytes']>;
  contentId_contains?: InputMaybe<Scalars['Bytes']>;
  contentId_in?: InputMaybe<Array<Scalars['Bytes']>>;
  contentId_not?: InputMaybe<Scalars['Bytes']>;
  contentId_not_contains?: InputMaybe<Scalars['Bytes']>;
  contentId_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  contractAddress?: InputMaybe<Scalars['Bytes']>;
  contractAddress_contains?: InputMaybe<Scalars['Bytes']>;
  contractAddress_in?: InputMaybe<Array<Scalars['Bytes']>>;
  contractAddress_not?: InputMaybe<Scalars['Bytes']>;
  contractAddress_not_contains?: InputMaybe<Scalars['Bytes']>;
  contractAddress_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  factory?: InputMaybe<Scalars['String']>;
  factory_contains?: InputMaybe<Scalars['String']>;
  factory_ends_with?: InputMaybe<Scalars['String']>;
  factory_gt?: InputMaybe<Scalars['String']>;
  factory_gte?: InputMaybe<Scalars['String']>;
  factory_in?: InputMaybe<Array<Scalars['String']>>;
  factory_lt?: InputMaybe<Scalars['String']>;
  factory_lte?: InputMaybe<Scalars['String']>;
  factory_not?: InputMaybe<Scalars['String']>;
  factory_not_contains?: InputMaybe<Scalars['String']>;
  factory_not_ends_with?: InputMaybe<Scalars['String']>;
  factory_not_in?: InputMaybe<Array<Scalars['String']>>;
  factory_not_starts_with?: InputMaybe<Scalars['String']>;
  factory_starts_with?: InputMaybe<Scalars['String']>;
  id?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  initialiser?: InputMaybe<Scalars['Bytes']>;
  initialiser_contains?: InputMaybe<Scalars['Bytes']>;
  initialiser_in?: InputMaybe<Array<Scalars['Bytes']>>;
  initialiser_not?: InputMaybe<Scalars['Bytes']>;
  initialiser_not_contains?: InputMaybe<Scalars['Bytes']>;
  initialiser_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  judge?: InputMaybe<Scalars['Bytes']>;
  judge_contains?: InputMaybe<Scalars['Bytes']>;
  judge_in?: InputMaybe<Array<Scalars['Bytes']>>;
  judge_not?: InputMaybe<Scalars['Bytes']>;
  judge_not_contains?: InputMaybe<Scalars['Bytes']>;
  judge_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  lastUpdateTime?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_gt?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_gte?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_in?: InputMaybe<Array<Scalars['BigInt']>>;
  lastUpdateTime_lt?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_lte?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_not?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  minPledge?: InputMaybe<Scalars['BigInt']>;
  minPledgeDueTime?: InputMaybe<Scalars['BigInt']>;
  minPledgeDueTime_gt?: InputMaybe<Scalars['BigInt']>;
  minPledgeDueTime_gte?: InputMaybe<Scalars['BigInt']>;
  minPledgeDueTime_in?: InputMaybe<Array<Scalars['BigInt']>>;
  minPledgeDueTime_lt?: InputMaybe<Scalars['BigInt']>;
  minPledgeDueTime_lte?: InputMaybe<Scalars['BigInt']>;
  minPledgeDueTime_not?: InputMaybe<Scalars['BigInt']>;
  minPledgeDueTime_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  minPledge_gt?: InputMaybe<Scalars['BigInt']>;
  minPledge_gte?: InputMaybe<Scalars['BigInt']>;
  minPledge_in?: InputMaybe<Array<Scalars['BigInt']>>;
  minPledge_lt?: InputMaybe<Scalars['BigInt']>;
  minPledge_lte?: InputMaybe<Scalars['BigInt']>;
  minPledge_not?: InputMaybe<Scalars['BigInt']>;
  minPledge_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeToken?: InputMaybe<Scalars['Bytes']>;
  pledgeToken_contains?: InputMaybe<Scalars['Bytes']>;
  pledgeToken_in?: InputMaybe<Array<Scalars['Bytes']>>;
  pledgeToken_not?: InputMaybe<Scalars['Bytes']>;
  pledgeToken_not_contains?: InputMaybe<Scalars['Bytes']>;
  pledgeToken_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  processDueTime?: InputMaybe<Scalars['BigInt']>;
  processDueTime_gt?: InputMaybe<Scalars['BigInt']>;
  processDueTime_gte?: InputMaybe<Scalars['BigInt']>;
  processDueTime_in?: InputMaybe<Array<Scalars['BigInt']>>;
  processDueTime_lt?: InputMaybe<Scalars['BigInt']>;
  processDueTime_lte?: InputMaybe<Scalars['BigInt']>;
  processDueTime_not?: InputMaybe<Scalars['BigInt']>;
  processDueTime_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  status?: InputMaybe<Scalars['String']>;
  status_contains?: InputMaybe<Scalars['String']>;
  status_ends_with?: InputMaybe<Scalars['String']>;
  status_gt?: InputMaybe<Scalars['String']>;
  status_gte?: InputMaybe<Scalars['String']>;
  status_in?: InputMaybe<Array<Scalars['String']>>;
  status_lt?: InputMaybe<Scalars['String']>;
  status_lte?: InputMaybe<Scalars['String']>;
  status_not?: InputMaybe<Scalars['String']>;
  status_not_contains?: InputMaybe<Scalars['String']>;
  status_not_ends_with?: InputMaybe<Scalars['String']>;
  status_not_in?: InputMaybe<Array<Scalars['String']>>;
  status_not_starts_with?: InputMaybe<Scalars['String']>;
  status_starts_with?: InputMaybe<Scalars['String']>;
  totalPledge?: InputMaybe<Scalars['BigInt']>;
  totalPledge_gt?: InputMaybe<Scalars['BigInt']>;
  totalPledge_gte?: InputMaybe<Scalars['BigInt']>;
  totalPledge_in?: InputMaybe<Array<Scalars['BigInt']>>;
  totalPledge_lt?: InputMaybe<Scalars['BigInt']>;
  totalPledge_lte?: InputMaybe<Scalars['BigInt']>;
  totalPledge_not?: InputMaybe<Scalars['BigInt']>;
  totalPledge_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  winner?: InputMaybe<Scalars['Bytes']>;
  winner_contains?: InputMaybe<Scalars['Bytes']>;
  winner_in?: InputMaybe<Array<Scalars['Bytes']>>;
  winner_not?: InputMaybe<Scalars['Bytes']>;
  winner_not_contains?: InputMaybe<Scalars['Bytes']>;
  winner_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
};

export enum CommonGoodProcess_OrderBy {
  ContentId = 'contentId',
  ContractAddress = 'contractAddress',
  Factory = 'factory',
  Id = 'id',
  Initialiser = 'initialiser',
  Judge = 'judge',
  LastUpdateTime = 'lastUpdateTime',
  MinPledge = 'minPledge',
  MinPledgeDueTime = 'minPledgeDueTime',
  PledgeToken = 'pledgeToken',
  Pledges = 'pledges',
  ProcessDueTime = 'processDueTime',
  Status = 'status',
  TotalPledge = 'totalPledge',
  Winner = 'winner',
}

export type Factory = {
  __typename?: 'Factory';
  commonGoods: Array<CommonGoodProcess>;
  count: Scalars['BigInt'];
  id: Scalars['ID'];
};

export type FactoryCommonGoodsArgs = {
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodProcess_OrderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  skip?: InputMaybe<Scalars['Int']>;
  where?: InputMaybe<CommonGoodProcess_Filter>;
};

export type Factory_Filter = {
  count?: InputMaybe<Scalars['BigInt']>;
  count_gt?: InputMaybe<Scalars['BigInt']>;
  count_gte?: InputMaybe<Scalars['BigInt']>;
  count_in?: InputMaybe<Array<Scalars['BigInt']>>;
  count_lt?: InputMaybe<Scalars['BigInt']>;
  count_lte?: InputMaybe<Scalars['BigInt']>;
  count_not?: InputMaybe<Scalars['BigInt']>;
  count_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  id?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
};

export enum Factory_OrderBy {
  CommonGoods = 'commonGoods',
  Count = 'count',
  Id = 'id',
}

export enum OrderDirection {
  Asc = 'asc',
  Desc = 'desc',
}

export type PledgeCg = {
  __typename?: 'PledgeCG';
  amount: Scalars['BigInt'];
  commonGood: CommonGoodProcess;
  id: Scalars['ID'];
  pledger: Scalars['Bytes'];
};

export type PledgeCg_Filter = {
  amount?: InputMaybe<Scalars['BigInt']>;
  amount_gt?: InputMaybe<Scalars['BigInt']>;
  amount_gte?: InputMaybe<Scalars['BigInt']>;
  amount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  amount_lt?: InputMaybe<Scalars['BigInt']>;
  amount_lte?: InputMaybe<Scalars['BigInt']>;
  amount_not?: InputMaybe<Scalars['BigInt']>;
  amount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  id?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  pledger?: InputMaybe<Scalars['Bytes']>;
  pledger_contains?: InputMaybe<Scalars['Bytes']>;
  pledger_in?: InputMaybe<Array<Scalars['Bytes']>>;
  pledger_not?: InputMaybe<Scalars['Bytes']>;
  pledger_not_contains?: InputMaybe<Scalars['Bytes']>;
  pledger_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
};

export enum PledgeCg_OrderBy {
  Amount = 'amount',
  CommonGood = 'commonGood',
  Id = 'id',
  Pledger = 'pledger',
}

export type Query = {
  __typename?: 'Query';
  /** Access to subgraph metadata */
  _meta?: Maybe<_Meta_>;
  commonGoodProcess?: Maybe<CommonGoodProcess>;
  commonGoodProcesses: Array<CommonGoodProcess>;
  factories: Array<Factory>;
  factory?: Maybe<Factory>;
  pledgeCG?: Maybe<PledgeCg>;
  pledgeCGs: Array<PledgeCg>;
};

export type Query_MetaArgs = {
  block?: InputMaybe<Block_Height>;
};

export type QueryCommonGoodProcessArgs = {
  block?: InputMaybe<Block_Height>;
  id: Scalars['ID'];
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryCommonGoodProcessesArgs = {
  block?: InputMaybe<Block_Height>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodProcess_OrderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  skip?: InputMaybe<Scalars['Int']>;
  subgraphError?: _SubgraphErrorPolicy_;
  where?: InputMaybe<CommonGoodProcess_Filter>;
};

export type QueryFactoriesArgs = {
  block?: InputMaybe<Block_Height>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<Factory_OrderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  skip?: InputMaybe<Scalars['Int']>;
  subgraphError?: _SubgraphErrorPolicy_;
  where?: InputMaybe<Factory_Filter>;
};

export type QueryFactoryArgs = {
  block?: InputMaybe<Block_Height>;
  id: Scalars['ID'];
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryPledgeCgArgs = {
  block?: InputMaybe<Block_Height>;
  id: Scalars['ID'];
  subgraphError?: _SubgraphErrorPolicy_;
};

export type QueryPledgeCGsArgs = {
  block?: InputMaybe<Block_Height>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeCg_OrderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  skip?: InputMaybe<Scalars['Int']>;
  subgraphError?: _SubgraphErrorPolicy_;
  where?: InputMaybe<PledgeCg_Filter>;
};

export type Subscription = {
  __typename?: 'Subscription';
  /** Access to subgraph metadata */
  _meta?: Maybe<_Meta_>;
  commonGoodProcess?: Maybe<CommonGoodProcess>;
  commonGoodProcesses: Array<CommonGoodProcess>;
  factories: Array<Factory>;
  factory?: Maybe<Factory>;
  pledgeCG?: Maybe<PledgeCg>;
  pledgeCGs: Array<PledgeCg>;
};

export type Subscription_MetaArgs = {
  block?: InputMaybe<Block_Height>;
};

export type SubscriptionCommonGoodProcessArgs = {
  block?: InputMaybe<Block_Height>;
  id: Scalars['ID'];
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionCommonGoodProcessesArgs = {
  block?: InputMaybe<Block_Height>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodProcess_OrderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  skip?: InputMaybe<Scalars['Int']>;
  subgraphError?: _SubgraphErrorPolicy_;
  where?: InputMaybe<CommonGoodProcess_Filter>;
};

export type SubscriptionFactoriesArgs = {
  block?: InputMaybe<Block_Height>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<Factory_OrderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  skip?: InputMaybe<Scalars['Int']>;
  subgraphError?: _SubgraphErrorPolicy_;
  where?: InputMaybe<Factory_Filter>;
};

export type SubscriptionFactoryArgs = {
  block?: InputMaybe<Block_Height>;
  id: Scalars['ID'];
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionPledgeCgArgs = {
  block?: InputMaybe<Block_Height>;
  id: Scalars['ID'];
  subgraphError?: _SubgraphErrorPolicy_;
};

export type SubscriptionPledgeCGsArgs = {
  block?: InputMaybe<Block_Height>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeCg_OrderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  skip?: InputMaybe<Scalars['Int']>;
  subgraphError?: _SubgraphErrorPolicy_;
  where?: InputMaybe<PledgeCg_Filter>;
};

export type _Block_ = {
  __typename?: '_Block_';
  /** The hash of the block */
  hash?: Maybe<Scalars['Bytes']>;
  /** The block number */
  number: Scalars['Int'];
};

/** The type for the top-level _meta field */
export type _Meta_ = {
  __typename?: '_Meta_';
  /**
   * Information about a specific subgraph block. The hash of the block
   * will be null if the _meta field has a block constraint that asks for
   * a block number. It will be filled if the _meta field has no block constraint
   * and therefore asks for the latest  block
   *
   */
  block: _Block_;
  /** The deployment ID */
  deployment: Scalars['String'];
  /** If `true`, the subgraph encountered indexing errors at some past block */
  hasIndexingErrors: Scalars['Boolean'];
};

export enum _SubgraphErrorPolicy_ {
  /** Data will be returned even if the subgraph has indexing errors */
  Allow = 'allow',
  /** If the subgraph has indexing errors, data will be omitted. The default. */
  Deny = 'deny',
}

export type OnCommonGoodProcessesSubscriptionVariables = Exact<{
  [key: string]: never;
}>;

export type OnCommonGoodProcessesSubscription = {
  __typename?: 'Subscription';
  commonGoodProcesses: Array<{
    __typename?: 'CommonGoodProcess';
    id: string;
    contractAddress: any;
    initialiser: any;
    judge: any;
    lastUpdateTime: any;
  }>;
};

export type CommonGoodProcessesQueryVariables = Exact<{ [key: string]: never }>;

export type CommonGoodProcessesQuery = {
  __typename?: 'Query';
  commonGoodProcesses: Array<{
    __typename?: 'CommonGoodProcess';
    id: string;
    contractAddress: any;
    initialiser: any;
    judge: any;
    lastUpdateTime: any;
  }>;
};

export const OnCommonGoodProcessesDocument = gql`
  subscription OnCommonGoodProcesses {
    commonGoodProcesses(orderBy: lastUpdateTime, orderDirection: desc) {
      id
      contractAddress
      initialiser
      judge
      lastUpdateTime
    }
  }
`;

/**
 * __useOnCommonGoodProcessesSubscription__
 *
 * To run a query within a React component, call `useOnCommonGoodProcessesSubscription` and pass it any options that fit your needs.
 * When your component renders, `useOnCommonGoodProcessesSubscription` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the subscription, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useOnCommonGoodProcessesSubscription({
 *   variables: {
 *   },
 * });
 */
export function useOnCommonGoodProcessesSubscription(
  baseOptions?: Apollo.SubscriptionHookOptions<
    OnCommonGoodProcessesSubscription,
    OnCommonGoodProcessesSubscriptionVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useSubscription<
    OnCommonGoodProcessesSubscription,
    OnCommonGoodProcessesSubscriptionVariables
  >(OnCommonGoodProcessesDocument, options);
}
export type OnCommonGoodProcessesSubscriptionHookResult = ReturnType<
  typeof useOnCommonGoodProcessesSubscription
>;
export function subscribeOnCommonGoodProcesses(
  client: ApolloReactCommon.ApolloClient<ApolloReactCommon.NormalizedCacheObject>,
  baseOptions: Omit<
    ApolloReactCommon.SubscriptionOptions<
      OnCommonGoodProcessesSubscriptionVariables,
      OnCommonGoodProcessesSubscription
    >,
    'query'
  >
) {
  const options = {
    ...defaultOptions,
    query: OnCommonGoodProcessesDocument,
    ...baseOptions,
  };
  return client.subscribe<
    OnCommonGoodProcessesSubscription,
    OnCommonGoodProcessesSubscriptionVariables
  >(options);
}
export type OnCommonGoodProcessesSubscriptionResult =
  ApolloReactCommon.SubscriptionResult<OnCommonGoodProcessesSubscription>;
export const CommonGoodProcessesDocument = gql`
  query CommonGoodProcesses {
    commonGoodProcesses(orderBy: lastUpdateTime, orderDirection: desc) {
      id
      contractAddress
      initialiser
      judge
      lastUpdateTime
    }
  }
`;

/**
 * __useCommonGoodProcessesQuery__
 *
 * To run a query within a React component, call `useCommonGoodProcessesQuery` and pass it any options that fit your needs.
 * When your component renders, `useCommonGoodProcessesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCommonGoodProcessesQuery({
 *   variables: {
 *   },
 * });
 */
export function useCommonGoodProcessesQuery(
  baseOptions?: Apollo.QueryHookOptions<
    CommonGoodProcessesQuery,
    CommonGoodProcessesQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery<
    CommonGoodProcessesQuery,
    CommonGoodProcessesQueryVariables
  >(CommonGoodProcessesDocument, options);
}
export function useCommonGoodProcessesLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<
    CommonGoodProcessesQuery,
    CommonGoodProcessesQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useLazyQuery<
    CommonGoodProcessesQuery,
    CommonGoodProcessesQueryVariables
  >(CommonGoodProcessesDocument, options);
}
export type CommonGoodProcessesQueryHookResult = ReturnType<
  typeof useCommonGoodProcessesQuery
>;
export type CommonGoodProcessesLazyQueryHookResult = ReturnType<
  typeof useCommonGoodProcessesLazyQuery
>;
export function queryCommonGoodProcesses(
  client: ApolloReactCommon.ApolloClient<ApolloReactCommon.NormalizedCacheObject>,
  baseOptions: Omit<
    ApolloReactCommon.QueryOptions<
      CommonGoodProcessesQueryVariables,
      CommonGoodProcessesQuery
    >,
    'query'
  >
) {
  const options = {
    ...defaultOptions,
    query: CommonGoodProcessesDocument,
    ...baseOptions,
  };
  return client.query<
    CommonGoodProcessesQuery,
    CommonGoodProcessesQueryVariables
  >(options);
}
export type CommonGoodProcessesQueryResult = ApolloReactCommon.QueryResult<
  CommonGoodProcessesQuery,
  CommonGoodProcessesQueryVariables
>;
