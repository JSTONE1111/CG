import { gql } from '@apollo/client';
import * as ApolloReactCommon from '@commongood/shared/data-access-subgraph/apollo';
import * as ApolloReactHooks from '@commongood/shared/data-access-subgraph/apollo';
export type Maybe<T> = T | null;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
const defaultOptions =  {}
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






/** The block at which the query should be executed. */
export type Block_Height = {
  /** Value containing a block hash */
  hash?: Maybe<Scalars['Bytes']>;
  /** Value containing a block number */
  number?: Maybe<Scalars['Int']>;
  /**
   * Value containing the minimum block number.
   * In the case of `number_gte`, the query will be executed on the latest block only if
   * the subgraph has progressed to or past the minimum block number.
   * Defaults to the latest block when omitted.
   */
  number_gte?: Maybe<Scalars['Int']>;
};


export type CommonGoodProcess = {
  __typename?: 'CommonGoodProcess';
  id: Scalars['ID'];
  contractAddress: Scalars['Bytes'];
  initialiser: Scalars['Bytes'];
  judge: Scalars['Bytes'];
  contentId: Scalars['Bytes'];
  minPledge: Scalars['BigInt'];
  minPledgeDueTime: Scalars['BigInt'];
  processDueTime: Scalars['BigInt'];
  pledgeToken: Scalars['Bytes'];
  status: Scalars['String'];
  factory: Factory;
  totalPledge: Scalars['BigInt'];
  pledges?: Maybe<Array<PledgeCg>>;
  winner?: Maybe<Scalars['Bytes']>;
  lastUpdateTime: Scalars['BigInt'];
};


export type CommonGoodProcessPledgesArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<PledgeCg_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<PledgeCg_Filter>;
};

export type CommonGoodProcess_Filter = {
  id?: Maybe<Scalars['ID']>;
  id_not?: Maybe<Scalars['ID']>;
  id_gt?: Maybe<Scalars['ID']>;
  id_lt?: Maybe<Scalars['ID']>;
  id_gte?: Maybe<Scalars['ID']>;
  id_lte?: Maybe<Scalars['ID']>;
  id_in?: Maybe<Array<Scalars['ID']>>;
  id_not_in?: Maybe<Array<Scalars['ID']>>;
  contractAddress?: Maybe<Scalars['Bytes']>;
  contractAddress_not?: Maybe<Scalars['Bytes']>;
  contractAddress_in?: Maybe<Array<Scalars['Bytes']>>;
  contractAddress_not_in?: Maybe<Array<Scalars['Bytes']>>;
  contractAddress_contains?: Maybe<Scalars['Bytes']>;
  contractAddress_not_contains?: Maybe<Scalars['Bytes']>;
  initialiser?: Maybe<Scalars['Bytes']>;
  initialiser_not?: Maybe<Scalars['Bytes']>;
  initialiser_in?: Maybe<Array<Scalars['Bytes']>>;
  initialiser_not_in?: Maybe<Array<Scalars['Bytes']>>;
  initialiser_contains?: Maybe<Scalars['Bytes']>;
  initialiser_not_contains?: Maybe<Scalars['Bytes']>;
  judge?: Maybe<Scalars['Bytes']>;
  judge_not?: Maybe<Scalars['Bytes']>;
  judge_in?: Maybe<Array<Scalars['Bytes']>>;
  judge_not_in?: Maybe<Array<Scalars['Bytes']>>;
  judge_contains?: Maybe<Scalars['Bytes']>;
  judge_not_contains?: Maybe<Scalars['Bytes']>;
  contentId?: Maybe<Scalars['Bytes']>;
  contentId_not?: Maybe<Scalars['Bytes']>;
  contentId_in?: Maybe<Array<Scalars['Bytes']>>;
  contentId_not_in?: Maybe<Array<Scalars['Bytes']>>;
  contentId_contains?: Maybe<Scalars['Bytes']>;
  contentId_not_contains?: Maybe<Scalars['Bytes']>;
  minPledge?: Maybe<Scalars['BigInt']>;
  minPledge_not?: Maybe<Scalars['BigInt']>;
  minPledge_gt?: Maybe<Scalars['BigInt']>;
  minPledge_lt?: Maybe<Scalars['BigInt']>;
  minPledge_gte?: Maybe<Scalars['BigInt']>;
  minPledge_lte?: Maybe<Scalars['BigInt']>;
  minPledge_in?: Maybe<Array<Scalars['BigInt']>>;
  minPledge_not_in?: Maybe<Array<Scalars['BigInt']>>;
  minPledgeDueTime?: Maybe<Scalars['BigInt']>;
  minPledgeDueTime_not?: Maybe<Scalars['BigInt']>;
  minPledgeDueTime_gt?: Maybe<Scalars['BigInt']>;
  minPledgeDueTime_lt?: Maybe<Scalars['BigInt']>;
  minPledgeDueTime_gte?: Maybe<Scalars['BigInt']>;
  minPledgeDueTime_lte?: Maybe<Scalars['BigInt']>;
  minPledgeDueTime_in?: Maybe<Array<Scalars['BigInt']>>;
  minPledgeDueTime_not_in?: Maybe<Array<Scalars['BigInt']>>;
  processDueTime?: Maybe<Scalars['BigInt']>;
  processDueTime_not?: Maybe<Scalars['BigInt']>;
  processDueTime_gt?: Maybe<Scalars['BigInt']>;
  processDueTime_lt?: Maybe<Scalars['BigInt']>;
  processDueTime_gte?: Maybe<Scalars['BigInt']>;
  processDueTime_lte?: Maybe<Scalars['BigInt']>;
  processDueTime_in?: Maybe<Array<Scalars['BigInt']>>;
  processDueTime_not_in?: Maybe<Array<Scalars['BigInt']>>;
  pledgeToken?: Maybe<Scalars['Bytes']>;
  pledgeToken_not?: Maybe<Scalars['Bytes']>;
  pledgeToken_in?: Maybe<Array<Scalars['Bytes']>>;
  pledgeToken_not_in?: Maybe<Array<Scalars['Bytes']>>;
  pledgeToken_contains?: Maybe<Scalars['Bytes']>;
  pledgeToken_not_contains?: Maybe<Scalars['Bytes']>;
  status?: Maybe<Scalars['String']>;
  status_not?: Maybe<Scalars['String']>;
  status_gt?: Maybe<Scalars['String']>;
  status_lt?: Maybe<Scalars['String']>;
  status_gte?: Maybe<Scalars['String']>;
  status_lte?: Maybe<Scalars['String']>;
  status_in?: Maybe<Array<Scalars['String']>>;
  status_not_in?: Maybe<Array<Scalars['String']>>;
  status_contains?: Maybe<Scalars['String']>;
  status_not_contains?: Maybe<Scalars['String']>;
  status_starts_with?: Maybe<Scalars['String']>;
  status_not_starts_with?: Maybe<Scalars['String']>;
  status_ends_with?: Maybe<Scalars['String']>;
  status_not_ends_with?: Maybe<Scalars['String']>;
  factory?: Maybe<Scalars['String']>;
  factory_not?: Maybe<Scalars['String']>;
  factory_gt?: Maybe<Scalars['String']>;
  factory_lt?: Maybe<Scalars['String']>;
  factory_gte?: Maybe<Scalars['String']>;
  factory_lte?: Maybe<Scalars['String']>;
  factory_in?: Maybe<Array<Scalars['String']>>;
  factory_not_in?: Maybe<Array<Scalars['String']>>;
  factory_contains?: Maybe<Scalars['String']>;
  factory_not_contains?: Maybe<Scalars['String']>;
  factory_starts_with?: Maybe<Scalars['String']>;
  factory_not_starts_with?: Maybe<Scalars['String']>;
  factory_ends_with?: Maybe<Scalars['String']>;
  factory_not_ends_with?: Maybe<Scalars['String']>;
  totalPledge?: Maybe<Scalars['BigInt']>;
  totalPledge_not?: Maybe<Scalars['BigInt']>;
  totalPledge_gt?: Maybe<Scalars['BigInt']>;
  totalPledge_lt?: Maybe<Scalars['BigInt']>;
  totalPledge_gte?: Maybe<Scalars['BigInt']>;
  totalPledge_lte?: Maybe<Scalars['BigInt']>;
  totalPledge_in?: Maybe<Array<Scalars['BigInt']>>;
  totalPledge_not_in?: Maybe<Array<Scalars['BigInt']>>;
  winner?: Maybe<Scalars['Bytes']>;
  winner_not?: Maybe<Scalars['Bytes']>;
  winner_in?: Maybe<Array<Scalars['Bytes']>>;
  winner_not_in?: Maybe<Array<Scalars['Bytes']>>;
  winner_contains?: Maybe<Scalars['Bytes']>;
  winner_not_contains?: Maybe<Scalars['Bytes']>;
  lastUpdateTime?: Maybe<Scalars['BigInt']>;
  lastUpdateTime_not?: Maybe<Scalars['BigInt']>;
  lastUpdateTime_gt?: Maybe<Scalars['BigInt']>;
  lastUpdateTime_lt?: Maybe<Scalars['BigInt']>;
  lastUpdateTime_gte?: Maybe<Scalars['BigInt']>;
  lastUpdateTime_lte?: Maybe<Scalars['BigInt']>;
  lastUpdateTime_in?: Maybe<Array<Scalars['BigInt']>>;
  lastUpdateTime_not_in?: Maybe<Array<Scalars['BigInt']>>;
};

export enum CommonGoodProcess_OrderBy {
  Id = 'id',
  ContractAddress = 'contractAddress',
  Initialiser = 'initialiser',
  Judge = 'judge',
  ContentId = 'contentId',
  MinPledge = 'minPledge',
  MinPledgeDueTime = 'minPledgeDueTime',
  ProcessDueTime = 'processDueTime',
  PledgeToken = 'pledgeToken',
  Status = 'status',
  Factory = 'factory',
  TotalPledge = 'totalPledge',
  Pledges = 'pledges',
  Winner = 'winner',
  LastUpdateTime = 'lastUpdateTime'
}

export type Factory = {
  __typename?: 'Factory';
  id: Scalars['ID'];
  count: Scalars['BigInt'];
  commonGoods: Array<CommonGoodProcess>;
};


export type FactoryCommonGoodsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<CommonGoodProcess_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<CommonGoodProcess_Filter>;
};

export type Factory_Filter = {
  id?: Maybe<Scalars['ID']>;
  id_not?: Maybe<Scalars['ID']>;
  id_gt?: Maybe<Scalars['ID']>;
  id_lt?: Maybe<Scalars['ID']>;
  id_gte?: Maybe<Scalars['ID']>;
  id_lte?: Maybe<Scalars['ID']>;
  id_in?: Maybe<Array<Scalars['ID']>>;
  id_not_in?: Maybe<Array<Scalars['ID']>>;
  count?: Maybe<Scalars['BigInt']>;
  count_not?: Maybe<Scalars['BigInt']>;
  count_gt?: Maybe<Scalars['BigInt']>;
  count_lt?: Maybe<Scalars['BigInt']>;
  count_gte?: Maybe<Scalars['BigInt']>;
  count_lte?: Maybe<Scalars['BigInt']>;
  count_in?: Maybe<Array<Scalars['BigInt']>>;
  count_not_in?: Maybe<Array<Scalars['BigInt']>>;
};

export enum Factory_OrderBy {
  Id = 'id',
  Count = 'count',
  CommonGoods = 'commonGoods'
}

/** Defines the order direction, either ascending or descending */
export enum OrderDirection {
  Asc = 'asc',
  Desc = 'desc'
}

export type PledgeCg = {
  __typename?: 'PledgeCG';
  id: Scalars['ID'];
  pledger: Scalars['Bytes'];
  amount: Scalars['BigInt'];
  commonGood: CommonGoodProcess;
};

export type PledgeCg_Filter = {
  id?: Maybe<Scalars['ID']>;
  id_not?: Maybe<Scalars['ID']>;
  id_gt?: Maybe<Scalars['ID']>;
  id_lt?: Maybe<Scalars['ID']>;
  id_gte?: Maybe<Scalars['ID']>;
  id_lte?: Maybe<Scalars['ID']>;
  id_in?: Maybe<Array<Scalars['ID']>>;
  id_not_in?: Maybe<Array<Scalars['ID']>>;
  pledger?: Maybe<Scalars['Bytes']>;
  pledger_not?: Maybe<Scalars['Bytes']>;
  pledger_in?: Maybe<Array<Scalars['Bytes']>>;
  pledger_not_in?: Maybe<Array<Scalars['Bytes']>>;
  pledger_contains?: Maybe<Scalars['Bytes']>;
  pledger_not_contains?: Maybe<Scalars['Bytes']>;
  amount?: Maybe<Scalars['BigInt']>;
  amount_not?: Maybe<Scalars['BigInt']>;
  amount_gt?: Maybe<Scalars['BigInt']>;
  amount_lt?: Maybe<Scalars['BigInt']>;
  amount_gte?: Maybe<Scalars['BigInt']>;
  amount_lte?: Maybe<Scalars['BigInt']>;
  amount_in?: Maybe<Array<Scalars['BigInt']>>;
  amount_not_in?: Maybe<Array<Scalars['BigInt']>>;
  commonGood?: Maybe<Scalars['String']>;
  commonGood_not?: Maybe<Scalars['String']>;
  commonGood_gt?: Maybe<Scalars['String']>;
  commonGood_lt?: Maybe<Scalars['String']>;
  commonGood_gte?: Maybe<Scalars['String']>;
  commonGood_lte?: Maybe<Scalars['String']>;
  commonGood_in?: Maybe<Array<Scalars['String']>>;
  commonGood_not_in?: Maybe<Array<Scalars['String']>>;
  commonGood_contains?: Maybe<Scalars['String']>;
  commonGood_not_contains?: Maybe<Scalars['String']>;
  commonGood_starts_with?: Maybe<Scalars['String']>;
  commonGood_not_starts_with?: Maybe<Scalars['String']>;
  commonGood_ends_with?: Maybe<Scalars['String']>;
  commonGood_not_ends_with?: Maybe<Scalars['String']>;
};

export enum PledgeCg_OrderBy {
  Id = 'id',
  Pledger = 'pledger',
  Amount = 'amount',
  CommonGood = 'commonGood'
}

export type Query = {
  __typename?: 'Query';
  factory?: Maybe<Factory>;
  factories: Array<Factory>;
  commonGoodProcess?: Maybe<CommonGoodProcess>;
  commonGoodProcesses: Array<CommonGoodProcess>;
  pledgeCG?: Maybe<PledgeCg>;
  pledgeCGs: Array<PledgeCg>;
  /** Access to subgraph metadata */
  _meta?: Maybe<_Meta_>;
};


export type QueryFactoryArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryFactoriesArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<Factory_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Factory_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryCommonGoodProcessArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryCommonGoodProcessesArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<CommonGoodProcess_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<CommonGoodProcess_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryPledgeCgArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryPledgeCGsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<PledgeCg_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<PledgeCg_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type Query_MetaArgs = {
  block?: Maybe<Block_Height>;
};

export type Subscription = {
  __typename?: 'Subscription';
  factory?: Maybe<Factory>;
  factories: Array<Factory>;
  commonGoodProcess?: Maybe<CommonGoodProcess>;
  commonGoodProcesses: Array<CommonGoodProcess>;
  pledgeCG?: Maybe<PledgeCg>;
  pledgeCGs: Array<PledgeCg>;
  /** Access to subgraph metadata */
  _meta?: Maybe<_Meta_>;
};


export type SubscriptionFactoryArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionFactoriesArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<Factory_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Factory_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionCommonGoodProcessArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionCommonGoodProcessesArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<CommonGoodProcess_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<CommonGoodProcess_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionPledgeCgArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionPledgeCGsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<PledgeCg_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<PledgeCg_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type Subscription_MetaArgs = {
  block?: Maybe<Block_Height>;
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
  Deny = 'deny'
}

export type PledgerQueryVariables = Exact<{
  pledger?: Maybe<Scalars['Bytes']>;
}>;


export type PledgerQuery = (
  { __typename?: 'Query' }
  & { pledgeCGs: Array<(
    { __typename?: 'PledgeCG' }
    & Pick<PledgeCg, 'id' | 'amount'>
  )> }
);

export type RefundPledgeQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type RefundPledgeQuery = (
  { __typename?: 'Query' }
  & { pledgeCG?: Maybe<(
    { __typename?: 'PledgeCG' }
    & Pick<PledgeCg, 'pledger' | 'amount'>
  )> }
);

export type CommonGoodProcessQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type CommonGoodProcessQuery = (
  { __typename?: 'Query' }
  & { commonGoodProcess?: Maybe<(
    { __typename?: 'CommonGoodProcess' }
    & Pick<CommonGoodProcess, 'id'>
    & { pledges?: Maybe<Array<(
      { __typename?: 'PledgeCG' }
      & Pick<PledgeCg, 'id' | 'pledger'>
    )>> }
  )> }
);


export const PledgerDocument = gql`
    query Pledger($pledger: Bytes) {
  pledgeCGs(where: {pledger: $pledger}) {
    id
    amount
  }
}
    `;

/**
 * __usePledgerQuery__
 *
 * To run a query within a React component, call `usePledgerQuery` and pass it any options that fit your needs.
 * When your component renders, `usePledgerQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePledgerQuery({
 *   variables: {
 *      pledger: // value for 'pledger'
 *   },
 * });
 */
export function usePledgerQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<PledgerQuery, PledgerQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<PledgerQuery, PledgerQueryVariables>(PledgerDocument, options);
      }
export function usePledgerLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<PledgerQuery, PledgerQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<PledgerQuery, PledgerQueryVariables>(PledgerDocument, options);
        }
export type PledgerQueryHookResult = ReturnType<typeof usePledgerQuery>;
export type PledgerLazyQueryHookResult = ReturnType<typeof usePledgerLazyQuery>;
export function queryPledger(client: ApolloReactCommon.ApolloClient<ApolloReactCommon.NormalizedCacheObject>, baseOptions: Omit<ApolloReactCommon.QueryOptions<PledgerQueryVariables, PledgerQuery>, 'query'>) {
const options = {...defaultOptions, query: PledgerDocument, ...baseOptions}
return client.query<PledgerQuery, PledgerQueryVariables>(options);
}
export type PledgerQueryResult = ApolloReactCommon.QueryResult<PledgerQuery, PledgerQueryVariables>;
export const RefundPledgeDocument = gql`
    query RefundPledge($id: ID!) {
  pledgeCG(id: $id) {
    pledger
    amount
  }
}
    `;

/**
 * __useRefundPledgeQuery__
 *
 * To run a query within a React component, call `useRefundPledgeQuery` and pass it any options that fit your needs.
 * When your component renders, `useRefundPledgeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useRefundPledgeQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useRefundPledgeQuery(baseOptions: ApolloReactHooks.QueryHookOptions<RefundPledgeQuery, RefundPledgeQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<RefundPledgeQuery, RefundPledgeQueryVariables>(RefundPledgeDocument, options);
      }
export function useRefundPledgeLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<RefundPledgeQuery, RefundPledgeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<RefundPledgeQuery, RefundPledgeQueryVariables>(RefundPledgeDocument, options);
        }
export type RefundPledgeQueryHookResult = ReturnType<typeof useRefundPledgeQuery>;
export type RefundPledgeLazyQueryHookResult = ReturnType<typeof useRefundPledgeLazyQuery>;
export function queryRefundPledge(client: ApolloReactCommon.ApolloClient<ApolloReactCommon.NormalizedCacheObject>, baseOptions: Omit<ApolloReactCommon.QueryOptions<RefundPledgeQueryVariables, RefundPledgeQuery>, 'query'>) {
const options = {...defaultOptions, query: RefundPledgeDocument, ...baseOptions}
return client.query<RefundPledgeQuery, RefundPledgeQueryVariables>(options);
}
export type RefundPledgeQueryResult = ApolloReactCommon.QueryResult<RefundPledgeQuery, RefundPledgeQueryVariables>;
export const CommonGoodProcessDocument = gql`
    query CommonGoodProcess($id: ID!) {
  commonGoodProcess(id: $id) {
    id
    pledges {
      id
      pledger
    }
  }
}
    `;

/**
 * __useCommonGoodProcessQuery__
 *
 * To run a query within a React component, call `useCommonGoodProcessQuery` and pass it any options that fit your needs.
 * When your component renders, `useCommonGoodProcessQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCommonGoodProcessQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useCommonGoodProcessQuery(baseOptions: ApolloReactHooks.QueryHookOptions<CommonGoodProcessQuery, CommonGoodProcessQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<CommonGoodProcessQuery, CommonGoodProcessQueryVariables>(CommonGoodProcessDocument, options);
      }
export function useCommonGoodProcessLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<CommonGoodProcessQuery, CommonGoodProcessQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<CommonGoodProcessQuery, CommonGoodProcessQueryVariables>(CommonGoodProcessDocument, options);
        }
export type CommonGoodProcessQueryHookResult = ReturnType<typeof useCommonGoodProcessQuery>;
export type CommonGoodProcessLazyQueryHookResult = ReturnType<typeof useCommonGoodProcessLazyQuery>;
export function queryCommonGoodProcess(client: ApolloReactCommon.ApolloClient<ApolloReactCommon.NormalizedCacheObject>, baseOptions: Omit<ApolloReactCommon.QueryOptions<CommonGoodProcessQueryVariables, CommonGoodProcessQuery>, 'query'>) {
const options = {...defaultOptions, query: CommonGoodProcessDocument, ...baseOptions}
return client.query<CommonGoodProcessQuery, CommonGoodProcessQueryVariables>(options);
}
export type CommonGoodProcessQueryResult = ApolloReactCommon.QueryResult<CommonGoodProcessQuery, CommonGoodProcessQueryVariables>;