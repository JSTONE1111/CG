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






export type BlockChangedFilter = {
  number_gte: Scalars['Int'];
};

export type Block_Height = {
  hash?: Maybe<Scalars['Bytes']>;
  number?: Maybe<Scalars['Int']>;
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
  factory: Factory;
  state: State;
  totalPledge: Scalars['BigInt'];
  pledges?: Maybe<Array<PledgeCg>>;
  pledgerCount: Scalars['Int'];
  withdrawnPledgerCount: Scalars['Int'];
  events: Array<Event>;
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


export type CommonGoodProcessEventsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<Event_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Event_Filter>;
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
  factory?: Maybe<Scalars['String']>;
  factory_not?: Maybe<Scalars['String']>;
  factory_gt?: Maybe<Scalars['String']>;
  factory_lt?: Maybe<Scalars['String']>;
  factory_gte?: Maybe<Scalars['String']>;
  factory_lte?: Maybe<Scalars['String']>;
  factory_in?: Maybe<Array<Scalars['String']>>;
  factory_not_in?: Maybe<Array<Scalars['String']>>;
  factory_contains?: Maybe<Scalars['String']>;
  factory_contains_nocase?: Maybe<Scalars['String']>;
  factory_not_contains?: Maybe<Scalars['String']>;
  factory_not_contains_nocase?: Maybe<Scalars['String']>;
  factory_starts_with?: Maybe<Scalars['String']>;
  factory_starts_with_nocase?: Maybe<Scalars['String']>;
  factory_not_starts_with?: Maybe<Scalars['String']>;
  factory_not_starts_with_nocase?: Maybe<Scalars['String']>;
  factory_ends_with?: Maybe<Scalars['String']>;
  factory_ends_with_nocase?: Maybe<Scalars['String']>;
  factory_not_ends_with?: Maybe<Scalars['String']>;
  factory_not_ends_with_nocase?: Maybe<Scalars['String']>;
  state?: Maybe<State>;
  state_not?: Maybe<State>;
  state_in?: Maybe<Array<State>>;
  state_not_in?: Maybe<Array<State>>;
  totalPledge?: Maybe<Scalars['BigInt']>;
  totalPledge_not?: Maybe<Scalars['BigInt']>;
  totalPledge_gt?: Maybe<Scalars['BigInt']>;
  totalPledge_lt?: Maybe<Scalars['BigInt']>;
  totalPledge_gte?: Maybe<Scalars['BigInt']>;
  totalPledge_lte?: Maybe<Scalars['BigInt']>;
  totalPledge_in?: Maybe<Array<Scalars['BigInt']>>;
  totalPledge_not_in?: Maybe<Array<Scalars['BigInt']>>;
  pledgerCount?: Maybe<Scalars['Int']>;
  pledgerCount_not?: Maybe<Scalars['Int']>;
  pledgerCount_gt?: Maybe<Scalars['Int']>;
  pledgerCount_lt?: Maybe<Scalars['Int']>;
  pledgerCount_gte?: Maybe<Scalars['Int']>;
  pledgerCount_lte?: Maybe<Scalars['Int']>;
  pledgerCount_in?: Maybe<Array<Scalars['Int']>>;
  pledgerCount_not_in?: Maybe<Array<Scalars['Int']>>;
  withdrawnPledgerCount?: Maybe<Scalars['Int']>;
  withdrawnPledgerCount_not?: Maybe<Scalars['Int']>;
  withdrawnPledgerCount_gt?: Maybe<Scalars['Int']>;
  withdrawnPledgerCount_lt?: Maybe<Scalars['Int']>;
  withdrawnPledgerCount_gte?: Maybe<Scalars['Int']>;
  withdrawnPledgerCount_lte?: Maybe<Scalars['Int']>;
  withdrawnPledgerCount_in?: Maybe<Array<Scalars['Int']>>;
  withdrawnPledgerCount_not_in?: Maybe<Array<Scalars['Int']>>;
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
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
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
  Factory = 'factory',
  State = 'state',
  TotalPledge = 'totalPledge',
  Pledges = 'pledges',
  PledgerCount = 'pledgerCount',
  WithdrawnPledgerCount = 'withdrawnPledgerCount',
  Events = 'events',
  Winner = 'winner',
  LastUpdateTime = 'lastUpdateTime'
}

export type Event = {
  __typename?: 'Event';
  id: Scalars['ID'];
  type?: Maybe<EventType>;
  commonGood: CommonGoodProcess;
  pledge?: Maybe<PledgeCg>;
  by: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGoodState: State;
  commonGoodTotalPledged: Scalars['BigInt'];
  commonGoodPledges: Scalars['BigInt'];
};

export enum EventType {
  Created = 'CREATED',
  Pledge = 'PLEDGE',
  PledgeWithdrawn = 'PLEDGE_WITHDRAWN',
  VerdictSuccess = 'VERDICT_SUCCESS',
  VerdictFailure = 'VERDICT_FAILURE',
  TimeoutProcess = 'TIMEOUT_PROCESS',
  TimeoutMinPledge = 'TIMEOUT_MIN_PLEDGE'
}

export type Event_Filter = {
  id?: Maybe<Scalars['ID']>;
  id_not?: Maybe<Scalars['ID']>;
  id_gt?: Maybe<Scalars['ID']>;
  id_lt?: Maybe<Scalars['ID']>;
  id_gte?: Maybe<Scalars['ID']>;
  id_lte?: Maybe<Scalars['ID']>;
  id_in?: Maybe<Array<Scalars['ID']>>;
  id_not_in?: Maybe<Array<Scalars['ID']>>;
  type?: Maybe<EventType>;
  type_not?: Maybe<EventType>;
  type_in?: Maybe<Array<EventType>>;
  type_not_in?: Maybe<Array<EventType>>;
  commonGood?: Maybe<Scalars['String']>;
  commonGood_not?: Maybe<Scalars['String']>;
  commonGood_gt?: Maybe<Scalars['String']>;
  commonGood_lt?: Maybe<Scalars['String']>;
  commonGood_gte?: Maybe<Scalars['String']>;
  commonGood_lte?: Maybe<Scalars['String']>;
  commonGood_in?: Maybe<Array<Scalars['String']>>;
  commonGood_not_in?: Maybe<Array<Scalars['String']>>;
  commonGood_contains?: Maybe<Scalars['String']>;
  commonGood_contains_nocase?: Maybe<Scalars['String']>;
  commonGood_not_contains?: Maybe<Scalars['String']>;
  commonGood_not_contains_nocase?: Maybe<Scalars['String']>;
  commonGood_starts_with?: Maybe<Scalars['String']>;
  commonGood_starts_with_nocase?: Maybe<Scalars['String']>;
  commonGood_not_starts_with?: Maybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: Maybe<Scalars['String']>;
  commonGood_ends_with?: Maybe<Scalars['String']>;
  commonGood_ends_with_nocase?: Maybe<Scalars['String']>;
  commonGood_not_ends_with?: Maybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: Maybe<Scalars['String']>;
  pledge?: Maybe<Scalars['String']>;
  pledge_not?: Maybe<Scalars['String']>;
  pledge_gt?: Maybe<Scalars['String']>;
  pledge_lt?: Maybe<Scalars['String']>;
  pledge_gte?: Maybe<Scalars['String']>;
  pledge_lte?: Maybe<Scalars['String']>;
  pledge_in?: Maybe<Array<Scalars['String']>>;
  pledge_not_in?: Maybe<Array<Scalars['String']>>;
  pledge_contains?: Maybe<Scalars['String']>;
  pledge_contains_nocase?: Maybe<Scalars['String']>;
  pledge_not_contains?: Maybe<Scalars['String']>;
  pledge_not_contains_nocase?: Maybe<Scalars['String']>;
  pledge_starts_with?: Maybe<Scalars['String']>;
  pledge_starts_with_nocase?: Maybe<Scalars['String']>;
  pledge_not_starts_with?: Maybe<Scalars['String']>;
  pledge_not_starts_with_nocase?: Maybe<Scalars['String']>;
  pledge_ends_with?: Maybe<Scalars['String']>;
  pledge_ends_with_nocase?: Maybe<Scalars['String']>;
  pledge_not_ends_with?: Maybe<Scalars['String']>;
  pledge_not_ends_with_nocase?: Maybe<Scalars['String']>;
  by?: Maybe<Scalars['Bytes']>;
  by_not?: Maybe<Scalars['Bytes']>;
  by_in?: Maybe<Array<Scalars['Bytes']>>;
  by_not_in?: Maybe<Array<Scalars['Bytes']>>;
  by_contains?: Maybe<Scalars['Bytes']>;
  by_not_contains?: Maybe<Scalars['Bytes']>;
  timestamp?: Maybe<Scalars['BigInt']>;
  timestamp_not?: Maybe<Scalars['BigInt']>;
  timestamp_gt?: Maybe<Scalars['BigInt']>;
  timestamp_lt?: Maybe<Scalars['BigInt']>;
  timestamp_gte?: Maybe<Scalars['BigInt']>;
  timestamp_lte?: Maybe<Scalars['BigInt']>;
  timestamp_in?: Maybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: Maybe<Array<Scalars['BigInt']>>;
  commonGoodState?: Maybe<State>;
  commonGoodState_not?: Maybe<State>;
  commonGoodState_in?: Maybe<Array<State>>;
  commonGoodState_not_in?: Maybe<Array<State>>;
  commonGoodTotalPledged?: Maybe<Scalars['BigInt']>;
  commonGoodTotalPledged_not?: Maybe<Scalars['BigInt']>;
  commonGoodTotalPledged_gt?: Maybe<Scalars['BigInt']>;
  commonGoodTotalPledged_lt?: Maybe<Scalars['BigInt']>;
  commonGoodTotalPledged_gte?: Maybe<Scalars['BigInt']>;
  commonGoodTotalPledged_lte?: Maybe<Scalars['BigInt']>;
  commonGoodTotalPledged_in?: Maybe<Array<Scalars['BigInt']>>;
  commonGoodTotalPledged_not_in?: Maybe<Array<Scalars['BigInt']>>;
  commonGoodPledges?: Maybe<Scalars['BigInt']>;
  commonGoodPledges_not?: Maybe<Scalars['BigInt']>;
  commonGoodPledges_gt?: Maybe<Scalars['BigInt']>;
  commonGoodPledges_lt?: Maybe<Scalars['BigInt']>;
  commonGoodPledges_gte?: Maybe<Scalars['BigInt']>;
  commonGoodPledges_lte?: Maybe<Scalars['BigInt']>;
  commonGoodPledges_in?: Maybe<Array<Scalars['BigInt']>>;
  commonGoodPledges_not_in?: Maybe<Array<Scalars['BigInt']>>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
};

export enum Event_OrderBy {
  Id = 'id',
  Type = 'type',
  CommonGood = 'commonGood',
  Pledge = 'pledge',
  By = 'by',
  Timestamp = 'timestamp',
  CommonGoodState = 'commonGoodState',
  CommonGoodTotalPledged = 'commonGoodTotalPledged',
  CommonGoodPledges = 'commonGoodPledges'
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
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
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
  commonGood: CommonGoodProcess;
  events: Array<Event>;
  amount: Scalars['BigInt'];
  pledges: Scalars['Int'];
  withdrawals: Scalars['Int'];
};


export type PledgeCgEventsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<Event_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Event_Filter>;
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
  commonGood?: Maybe<Scalars['String']>;
  commonGood_not?: Maybe<Scalars['String']>;
  commonGood_gt?: Maybe<Scalars['String']>;
  commonGood_lt?: Maybe<Scalars['String']>;
  commonGood_gte?: Maybe<Scalars['String']>;
  commonGood_lte?: Maybe<Scalars['String']>;
  commonGood_in?: Maybe<Array<Scalars['String']>>;
  commonGood_not_in?: Maybe<Array<Scalars['String']>>;
  commonGood_contains?: Maybe<Scalars['String']>;
  commonGood_contains_nocase?: Maybe<Scalars['String']>;
  commonGood_not_contains?: Maybe<Scalars['String']>;
  commonGood_not_contains_nocase?: Maybe<Scalars['String']>;
  commonGood_starts_with?: Maybe<Scalars['String']>;
  commonGood_starts_with_nocase?: Maybe<Scalars['String']>;
  commonGood_not_starts_with?: Maybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: Maybe<Scalars['String']>;
  commonGood_ends_with?: Maybe<Scalars['String']>;
  commonGood_ends_with_nocase?: Maybe<Scalars['String']>;
  commonGood_not_ends_with?: Maybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: Maybe<Scalars['String']>;
  amount?: Maybe<Scalars['BigInt']>;
  amount_not?: Maybe<Scalars['BigInt']>;
  amount_gt?: Maybe<Scalars['BigInt']>;
  amount_lt?: Maybe<Scalars['BigInt']>;
  amount_gte?: Maybe<Scalars['BigInt']>;
  amount_lte?: Maybe<Scalars['BigInt']>;
  amount_in?: Maybe<Array<Scalars['BigInt']>>;
  amount_not_in?: Maybe<Array<Scalars['BigInt']>>;
  pledges?: Maybe<Scalars['Int']>;
  pledges_not?: Maybe<Scalars['Int']>;
  pledges_gt?: Maybe<Scalars['Int']>;
  pledges_lt?: Maybe<Scalars['Int']>;
  pledges_gte?: Maybe<Scalars['Int']>;
  pledges_lte?: Maybe<Scalars['Int']>;
  pledges_in?: Maybe<Array<Scalars['Int']>>;
  pledges_not_in?: Maybe<Array<Scalars['Int']>>;
  withdrawals?: Maybe<Scalars['Int']>;
  withdrawals_not?: Maybe<Scalars['Int']>;
  withdrawals_gt?: Maybe<Scalars['Int']>;
  withdrawals_lt?: Maybe<Scalars['Int']>;
  withdrawals_gte?: Maybe<Scalars['Int']>;
  withdrawals_lte?: Maybe<Scalars['Int']>;
  withdrawals_in?: Maybe<Array<Scalars['Int']>>;
  withdrawals_not_in?: Maybe<Array<Scalars['Int']>>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
};

export enum PledgeCg_OrderBy {
  Id = 'id',
  Pledger = 'pledger',
  CommonGood = 'commonGood',
  Events = 'events',
  Amount = 'amount',
  Pledges = 'pledges',
  Withdrawals = 'withdrawals'
}

export type Query = {
  __typename?: 'Query';
  factory?: Maybe<Factory>;
  factories: Array<Factory>;
  commonGoodProcess?: Maybe<CommonGoodProcess>;
  commonGoodProcesses: Array<CommonGoodProcess>;
  pledgeCG?: Maybe<PledgeCg>;
  pledgeCGs: Array<PledgeCg>;
  event?: Maybe<Event>;
  events: Array<Event>;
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


export type QueryEventArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryEventsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<Event_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Event_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type Query_MetaArgs = {
  block?: Maybe<Block_Height>;
};

export enum State {
  Active = 'ACTIVE',
  Success = 'SUCCESS',
  FailedJudge = 'FAILED_JUDGE',
  FailedTimeoutProcess = 'FAILED_TIMEOUT_PROCESS',
  FailedTimeoutMinPledge = 'FAILED_TIMEOUT_MIN_PLEDGE'
}

export type Subscription = {
  __typename?: 'Subscription';
  factory?: Maybe<Factory>;
  factories: Array<Factory>;
  commonGoodProcess?: Maybe<CommonGoodProcess>;
  commonGoodProcesses: Array<CommonGoodProcess>;
  pledgeCG?: Maybe<PledgeCg>;
  pledgeCGs: Array<PledgeCg>;
  event?: Maybe<Event>;
  events: Array<Event>;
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


export type SubscriptionEventArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionEventsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<Event_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<Event_Filter>;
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

export type OnCommonGoodProcessesSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type OnCommonGoodProcessesSubscription = (
  { __typename?: 'Subscription' }
  & { commonGoodProcesses: Array<(
    { __typename?: 'CommonGoodProcess' }
    & Pick<CommonGoodProcess, 'id' | 'contractAddress' | 'initialiser' | 'judge' | 'lastUpdateTime'>
  )> }
);

export type CommonGoodProcessesQueryVariables = Exact<{ [key: string]: never; }>;


export type CommonGoodProcessesQuery = (
  { __typename?: 'Query' }
  & { commonGoodProcesses: Array<(
    { __typename?: 'CommonGoodProcess' }
    & Pick<CommonGoodProcess, 'id' | 'contractAddress' | 'initialiser' | 'judge' | 'lastUpdateTime'>
  )> }
);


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
export function useOnCommonGoodProcessesSubscription(baseOptions?: ApolloReactHooks.SubscriptionHookOptions<OnCommonGoodProcessesSubscription, OnCommonGoodProcessesSubscriptionVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useSubscription<OnCommonGoodProcessesSubscription, OnCommonGoodProcessesSubscriptionVariables>(OnCommonGoodProcessesDocument, options);
      }
export type OnCommonGoodProcessesSubscriptionHookResult = ReturnType<typeof useOnCommonGoodProcessesSubscription>;
export function subscribeOnCommonGoodProcesses(client: ApolloReactCommon.ApolloClient<ApolloReactCommon.NormalizedCacheObject>, baseOptions: Omit<ApolloReactCommon.SubscriptionOptions<OnCommonGoodProcessesSubscriptionVariables, OnCommonGoodProcessesSubscription>, 'query'>) {
const options = {...defaultOptions, query: OnCommonGoodProcessesDocument, ...baseOptions}
return client.subscribe<OnCommonGoodProcessesSubscription, OnCommonGoodProcessesSubscriptionVariables>(options);
}
export type OnCommonGoodProcessesSubscriptionResult = ApolloReactCommon.SubscriptionResult<OnCommonGoodProcessesSubscription>;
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
export function useCommonGoodProcessesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<CommonGoodProcessesQuery, CommonGoodProcessesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<CommonGoodProcessesQuery, CommonGoodProcessesQueryVariables>(CommonGoodProcessesDocument, options);
      }
export function useCommonGoodProcessesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<CommonGoodProcessesQuery, CommonGoodProcessesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<CommonGoodProcessesQuery, CommonGoodProcessesQueryVariables>(CommonGoodProcessesDocument, options);
        }
export type CommonGoodProcessesQueryHookResult = ReturnType<typeof useCommonGoodProcessesQuery>;
export type CommonGoodProcessesLazyQueryHookResult = ReturnType<typeof useCommonGoodProcessesLazyQuery>;
export function queryCommonGoodProcesses(client: ApolloReactCommon.ApolloClient<ApolloReactCommon.NormalizedCacheObject>, baseOptions: Omit<ApolloReactCommon.QueryOptions<CommonGoodProcessesQueryVariables, CommonGoodProcessesQuery>, 'query'>) {
const options = {...defaultOptions, query: CommonGoodProcessesDocument, ...baseOptions}
return client.query<CommonGoodProcessesQuery, CommonGoodProcessesQueryVariables>(options);
}
export type CommonGoodProcessesQueryResult = ApolloReactCommon.QueryResult<CommonGoodProcessesQuery, CommonGoodProcessesQueryVariables>;