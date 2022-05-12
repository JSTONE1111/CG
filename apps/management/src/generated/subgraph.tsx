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


export type CommonGoodRecord = {
  __typename?: 'CommonGoodRecord';
  id: Scalars['ID'];
  contractAddress: Scalars['Bytes'];
  initialiser: EoaRecord;
  judge: Scalars['Bytes'];
  CID: Scalars['Bytes'];
  minPledge: Scalars['BigInt'];
  minPledgeDueTime: Scalars['BigInt'];
  processDueTime: Scalars['BigInt'];
  pledgeToken: Scalars['Bytes'];
  factory: FactoryRecord;
  createdAt: Scalars['BigInt'];
  state: CommonGoodRecordState;
  totalPledge: Scalars['BigInt'];
  pledges?: Maybe<Array<PledgeRecord>>;
  pledgerCount: Scalars['Int'];
  withdrawnPledgerCount: Scalars['Int'];
  events: Array<EventRecord>;
  winner?: Maybe<Scalars['Bytes']>;
  lastUpdateTime: Scalars['BigInt'];
};


export type CommonGoodRecordPledgesArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<PledgeRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<PledgeRecord_Filter>;
};


export type CommonGoodRecordEventsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<EventRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<EventRecord_Filter>;
};

export enum CommonGoodRecordState {
  Active = 'ACTIVE',
  Success = 'SUCCESS',
  FailedJudge = 'FAILED_JUDGE',
  FailedTimeoutProcess = 'FAILED_TIMEOUT_PROCESS',
  FailedTimeoutMinPledge = 'FAILED_TIMEOUT_MIN_PLEDGE'
}

export type CommonGoodRecord_Filter = {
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
  initialiser?: Maybe<Scalars['String']>;
  initialiser_not?: Maybe<Scalars['String']>;
  initialiser_gt?: Maybe<Scalars['String']>;
  initialiser_lt?: Maybe<Scalars['String']>;
  initialiser_gte?: Maybe<Scalars['String']>;
  initialiser_lte?: Maybe<Scalars['String']>;
  initialiser_in?: Maybe<Array<Scalars['String']>>;
  initialiser_not_in?: Maybe<Array<Scalars['String']>>;
  initialiser_contains?: Maybe<Scalars['String']>;
  initialiser_contains_nocase?: Maybe<Scalars['String']>;
  initialiser_not_contains?: Maybe<Scalars['String']>;
  initialiser_not_contains_nocase?: Maybe<Scalars['String']>;
  initialiser_starts_with?: Maybe<Scalars['String']>;
  initialiser_starts_with_nocase?: Maybe<Scalars['String']>;
  initialiser_not_starts_with?: Maybe<Scalars['String']>;
  initialiser_not_starts_with_nocase?: Maybe<Scalars['String']>;
  initialiser_ends_with?: Maybe<Scalars['String']>;
  initialiser_ends_with_nocase?: Maybe<Scalars['String']>;
  initialiser_not_ends_with?: Maybe<Scalars['String']>;
  initialiser_not_ends_with_nocase?: Maybe<Scalars['String']>;
  judge?: Maybe<Scalars['Bytes']>;
  judge_not?: Maybe<Scalars['Bytes']>;
  judge_in?: Maybe<Array<Scalars['Bytes']>>;
  judge_not_in?: Maybe<Array<Scalars['Bytes']>>;
  judge_contains?: Maybe<Scalars['Bytes']>;
  judge_not_contains?: Maybe<Scalars['Bytes']>;
  CID?: Maybe<Scalars['Bytes']>;
  CID_not?: Maybe<Scalars['Bytes']>;
  CID_in?: Maybe<Array<Scalars['Bytes']>>;
  CID_not_in?: Maybe<Array<Scalars['Bytes']>>;
  CID_contains?: Maybe<Scalars['Bytes']>;
  CID_not_contains?: Maybe<Scalars['Bytes']>;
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
  createdAt?: Maybe<Scalars['BigInt']>;
  createdAt_not?: Maybe<Scalars['BigInt']>;
  createdAt_gt?: Maybe<Scalars['BigInt']>;
  createdAt_lt?: Maybe<Scalars['BigInt']>;
  createdAt_gte?: Maybe<Scalars['BigInt']>;
  createdAt_lte?: Maybe<Scalars['BigInt']>;
  createdAt_in?: Maybe<Array<Scalars['BigInt']>>;
  createdAt_not_in?: Maybe<Array<Scalars['BigInt']>>;
  state?: Maybe<CommonGoodRecordState>;
  state_not?: Maybe<CommonGoodRecordState>;
  state_in?: Maybe<Array<CommonGoodRecordState>>;
  state_not_in?: Maybe<Array<CommonGoodRecordState>>;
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

export enum CommonGoodRecord_OrderBy {
  Id = 'id',
  ContractAddress = 'contractAddress',
  Initialiser = 'initialiser',
  Judge = 'judge',
  Cid = 'CID',
  MinPledge = 'minPledge',
  MinPledgeDueTime = 'minPledgeDueTime',
  ProcessDueTime = 'processDueTime',
  PledgeToken = 'pledgeToken',
  Factory = 'factory',
  CreatedAt = 'createdAt',
  State = 'state',
  TotalPledge = 'totalPledge',
  Pledges = 'pledges',
  PledgerCount = 'pledgerCount',
  WithdrawnPledgerCount = 'withdrawnPledgerCount',
  Events = 'events',
  Winner = 'winner',
  LastUpdateTime = 'lastUpdateTime'
}

export type EoaRecord = {
  __typename?: 'EOARecord';
  id: Scalars['ID'];
  createdAt: Scalars['BigInt'];
  updatedAt: Scalars['BigInt'];
  pledges: Array<PledgeRecord>;
  pledgeCount: Scalars['Int'];
  withdrawCount: Scalars['Int'];
  pledgeTotal: Scalars['BigInt'];
  events: Array<EventRecord>;
  founded: Array<CommonGoodRecord>;
  closed: Array<CommonGoodRecord>;
};


export type EoaRecordPledgesArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<PledgeRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<PledgeRecord_Filter>;
};


export type EoaRecordEventsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<EventRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<EventRecord_Filter>;
};


export type EoaRecordFoundedArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<CommonGoodRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<CommonGoodRecord_Filter>;
};


export type EoaRecordClosedArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<CommonGoodRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<CommonGoodRecord_Filter>;
};

export type EoaRecord_Filter = {
  id?: Maybe<Scalars['ID']>;
  id_not?: Maybe<Scalars['ID']>;
  id_gt?: Maybe<Scalars['ID']>;
  id_lt?: Maybe<Scalars['ID']>;
  id_gte?: Maybe<Scalars['ID']>;
  id_lte?: Maybe<Scalars['ID']>;
  id_in?: Maybe<Array<Scalars['ID']>>;
  id_not_in?: Maybe<Array<Scalars['ID']>>;
  createdAt?: Maybe<Scalars['BigInt']>;
  createdAt_not?: Maybe<Scalars['BigInt']>;
  createdAt_gt?: Maybe<Scalars['BigInt']>;
  createdAt_lt?: Maybe<Scalars['BigInt']>;
  createdAt_gte?: Maybe<Scalars['BigInt']>;
  createdAt_lte?: Maybe<Scalars['BigInt']>;
  createdAt_in?: Maybe<Array<Scalars['BigInt']>>;
  createdAt_not_in?: Maybe<Array<Scalars['BigInt']>>;
  updatedAt?: Maybe<Scalars['BigInt']>;
  updatedAt_not?: Maybe<Scalars['BigInt']>;
  updatedAt_gt?: Maybe<Scalars['BigInt']>;
  updatedAt_lt?: Maybe<Scalars['BigInt']>;
  updatedAt_gte?: Maybe<Scalars['BigInt']>;
  updatedAt_lte?: Maybe<Scalars['BigInt']>;
  updatedAt_in?: Maybe<Array<Scalars['BigInt']>>;
  updatedAt_not_in?: Maybe<Array<Scalars['BigInt']>>;
  pledgeCount?: Maybe<Scalars['Int']>;
  pledgeCount_not?: Maybe<Scalars['Int']>;
  pledgeCount_gt?: Maybe<Scalars['Int']>;
  pledgeCount_lt?: Maybe<Scalars['Int']>;
  pledgeCount_gte?: Maybe<Scalars['Int']>;
  pledgeCount_lte?: Maybe<Scalars['Int']>;
  pledgeCount_in?: Maybe<Array<Scalars['Int']>>;
  pledgeCount_not_in?: Maybe<Array<Scalars['Int']>>;
  withdrawCount?: Maybe<Scalars['Int']>;
  withdrawCount_not?: Maybe<Scalars['Int']>;
  withdrawCount_gt?: Maybe<Scalars['Int']>;
  withdrawCount_lt?: Maybe<Scalars['Int']>;
  withdrawCount_gte?: Maybe<Scalars['Int']>;
  withdrawCount_lte?: Maybe<Scalars['Int']>;
  withdrawCount_in?: Maybe<Array<Scalars['Int']>>;
  withdrawCount_not_in?: Maybe<Array<Scalars['Int']>>;
  pledgeTotal?: Maybe<Scalars['BigInt']>;
  pledgeTotal_not?: Maybe<Scalars['BigInt']>;
  pledgeTotal_gt?: Maybe<Scalars['BigInt']>;
  pledgeTotal_lt?: Maybe<Scalars['BigInt']>;
  pledgeTotal_gte?: Maybe<Scalars['BigInt']>;
  pledgeTotal_lte?: Maybe<Scalars['BigInt']>;
  pledgeTotal_in?: Maybe<Array<Scalars['BigInt']>>;
  pledgeTotal_not_in?: Maybe<Array<Scalars['BigInt']>>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
};

export enum EoaRecord_OrderBy {
  Id = 'id',
  CreatedAt = 'createdAt',
  UpdatedAt = 'updatedAt',
  Pledges = 'pledges',
  PledgeCount = 'pledgeCount',
  WithdrawCount = 'withdrawCount',
  PledgeTotal = 'pledgeTotal',
  Events = 'events',
  Founded = 'founded',
  Closed = 'closed'
}

export type EventRecord = {
  __typename?: 'EventRecord';
  id: Scalars['ID'];
  type?: Maybe<EventRecordType>;
  commonGood: CommonGoodRecord;
  pledge?: Maybe<PledgeRecord>;
  by: EoaRecord;
  timestamp: Scalars['BigInt'];
  commonGoodState: CommonGoodRecordState;
  commonGoodTotalPledged: Scalars['BigInt'];
  commonGoodPledgerCount: Scalars['Int'];
};

export enum EventRecordType {
  Created = 'CREATED',
  Pledge = 'PLEDGE',
  PledgeWithdrawn = 'PLEDGE_WITHDRAWN',
  VerdictSuccess = 'VERDICT_SUCCESS',
  VerdictFailure = 'VERDICT_FAILURE',
  TimeoutProcess = 'TIMEOUT_PROCESS',
  TimeoutMinPledge = 'TIMEOUT_MIN_PLEDGE'
}

export type EventRecord_Filter = {
  id?: Maybe<Scalars['ID']>;
  id_not?: Maybe<Scalars['ID']>;
  id_gt?: Maybe<Scalars['ID']>;
  id_lt?: Maybe<Scalars['ID']>;
  id_gte?: Maybe<Scalars['ID']>;
  id_lte?: Maybe<Scalars['ID']>;
  id_in?: Maybe<Array<Scalars['ID']>>;
  id_not_in?: Maybe<Array<Scalars['ID']>>;
  type?: Maybe<EventRecordType>;
  type_not?: Maybe<EventRecordType>;
  type_in?: Maybe<Array<EventRecordType>>;
  type_not_in?: Maybe<Array<EventRecordType>>;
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
  by?: Maybe<Scalars['String']>;
  by_not?: Maybe<Scalars['String']>;
  by_gt?: Maybe<Scalars['String']>;
  by_lt?: Maybe<Scalars['String']>;
  by_gte?: Maybe<Scalars['String']>;
  by_lte?: Maybe<Scalars['String']>;
  by_in?: Maybe<Array<Scalars['String']>>;
  by_not_in?: Maybe<Array<Scalars['String']>>;
  by_contains?: Maybe<Scalars['String']>;
  by_contains_nocase?: Maybe<Scalars['String']>;
  by_not_contains?: Maybe<Scalars['String']>;
  by_not_contains_nocase?: Maybe<Scalars['String']>;
  by_starts_with?: Maybe<Scalars['String']>;
  by_starts_with_nocase?: Maybe<Scalars['String']>;
  by_not_starts_with?: Maybe<Scalars['String']>;
  by_not_starts_with_nocase?: Maybe<Scalars['String']>;
  by_ends_with?: Maybe<Scalars['String']>;
  by_ends_with_nocase?: Maybe<Scalars['String']>;
  by_not_ends_with?: Maybe<Scalars['String']>;
  by_not_ends_with_nocase?: Maybe<Scalars['String']>;
  timestamp?: Maybe<Scalars['BigInt']>;
  timestamp_not?: Maybe<Scalars['BigInt']>;
  timestamp_gt?: Maybe<Scalars['BigInt']>;
  timestamp_lt?: Maybe<Scalars['BigInt']>;
  timestamp_gte?: Maybe<Scalars['BigInt']>;
  timestamp_lte?: Maybe<Scalars['BigInt']>;
  timestamp_in?: Maybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: Maybe<Array<Scalars['BigInt']>>;
  commonGoodState?: Maybe<CommonGoodRecordState>;
  commonGoodState_not?: Maybe<CommonGoodRecordState>;
  commonGoodState_in?: Maybe<Array<CommonGoodRecordState>>;
  commonGoodState_not_in?: Maybe<Array<CommonGoodRecordState>>;
  commonGoodTotalPledged?: Maybe<Scalars['BigInt']>;
  commonGoodTotalPledged_not?: Maybe<Scalars['BigInt']>;
  commonGoodTotalPledged_gt?: Maybe<Scalars['BigInt']>;
  commonGoodTotalPledged_lt?: Maybe<Scalars['BigInt']>;
  commonGoodTotalPledged_gte?: Maybe<Scalars['BigInt']>;
  commonGoodTotalPledged_lte?: Maybe<Scalars['BigInt']>;
  commonGoodTotalPledged_in?: Maybe<Array<Scalars['BigInt']>>;
  commonGoodTotalPledged_not_in?: Maybe<Array<Scalars['BigInt']>>;
  commonGoodPledgerCount?: Maybe<Scalars['Int']>;
  commonGoodPledgerCount_not?: Maybe<Scalars['Int']>;
  commonGoodPledgerCount_gt?: Maybe<Scalars['Int']>;
  commonGoodPledgerCount_lt?: Maybe<Scalars['Int']>;
  commonGoodPledgerCount_gte?: Maybe<Scalars['Int']>;
  commonGoodPledgerCount_lte?: Maybe<Scalars['Int']>;
  commonGoodPledgerCount_in?: Maybe<Array<Scalars['Int']>>;
  commonGoodPledgerCount_not_in?: Maybe<Array<Scalars['Int']>>;
  /** Filter for the block changed event. */
  _change_block?: Maybe<BlockChangedFilter>;
};

export enum EventRecord_OrderBy {
  Id = 'id',
  Type = 'type',
  CommonGood = 'commonGood',
  Pledge = 'pledge',
  By = 'by',
  Timestamp = 'timestamp',
  CommonGoodState = 'commonGoodState',
  CommonGoodTotalPledged = 'commonGoodTotalPledged',
  CommonGoodPledgerCount = 'commonGoodPledgerCount'
}

export type FactoryRecord = {
  __typename?: 'FactoryRecord';
  id: Scalars['ID'];
  count: Scalars['BigInt'];
  commonGoods: Array<CommonGoodRecord>;
};


export type FactoryRecordCommonGoodsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<CommonGoodRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<CommonGoodRecord_Filter>;
};

export type FactoryRecord_Filter = {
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

export enum FactoryRecord_OrderBy {
  Id = 'id',
  Count = 'count',
  CommonGoods = 'commonGoods'
}

/** Defines the order direction, either ascending or descending */
export enum OrderDirection {
  Asc = 'asc',
  Desc = 'desc'
}

export type PledgeRecord = {
  __typename?: 'PledgeRecord';
  id: Scalars['ID'];
  pledger: EoaRecord;
  commonGood: CommonGoodRecord;
  events: Array<EventRecord>;
  amount: Scalars['BigInt'];
  pledges: Scalars['Int'];
  withdrawals: Scalars['Int'];
};


export type PledgeRecordEventsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<EventRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<EventRecord_Filter>;
};

export type PledgeRecord_Filter = {
  id?: Maybe<Scalars['ID']>;
  id_not?: Maybe<Scalars['ID']>;
  id_gt?: Maybe<Scalars['ID']>;
  id_lt?: Maybe<Scalars['ID']>;
  id_gte?: Maybe<Scalars['ID']>;
  id_lte?: Maybe<Scalars['ID']>;
  id_in?: Maybe<Array<Scalars['ID']>>;
  id_not_in?: Maybe<Array<Scalars['ID']>>;
  pledger?: Maybe<Scalars['String']>;
  pledger_not?: Maybe<Scalars['String']>;
  pledger_gt?: Maybe<Scalars['String']>;
  pledger_lt?: Maybe<Scalars['String']>;
  pledger_gte?: Maybe<Scalars['String']>;
  pledger_lte?: Maybe<Scalars['String']>;
  pledger_in?: Maybe<Array<Scalars['String']>>;
  pledger_not_in?: Maybe<Array<Scalars['String']>>;
  pledger_contains?: Maybe<Scalars['String']>;
  pledger_contains_nocase?: Maybe<Scalars['String']>;
  pledger_not_contains?: Maybe<Scalars['String']>;
  pledger_not_contains_nocase?: Maybe<Scalars['String']>;
  pledger_starts_with?: Maybe<Scalars['String']>;
  pledger_starts_with_nocase?: Maybe<Scalars['String']>;
  pledger_not_starts_with?: Maybe<Scalars['String']>;
  pledger_not_starts_with_nocase?: Maybe<Scalars['String']>;
  pledger_ends_with?: Maybe<Scalars['String']>;
  pledger_ends_with_nocase?: Maybe<Scalars['String']>;
  pledger_not_ends_with?: Maybe<Scalars['String']>;
  pledger_not_ends_with_nocase?: Maybe<Scalars['String']>;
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

export enum PledgeRecord_OrderBy {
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
  factoryRecord?: Maybe<FactoryRecord>;
  factoryRecords: Array<FactoryRecord>;
  commonGoodRecord?: Maybe<CommonGoodRecord>;
  commonGoodRecords: Array<CommonGoodRecord>;
  pledgeRecord?: Maybe<PledgeRecord>;
  pledgeRecords: Array<PledgeRecord>;
  eventRecord?: Maybe<EventRecord>;
  eventRecords: Array<EventRecord>;
  eoarecord?: Maybe<EoaRecord>;
  eoarecords: Array<EoaRecord>;
  /** Access to subgraph metadata */
  _meta?: Maybe<_Meta_>;
};


export type QueryFactoryRecordArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryFactoryRecordsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<FactoryRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<FactoryRecord_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryCommonGoodRecordArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryCommonGoodRecordsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<CommonGoodRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<CommonGoodRecord_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryPledgeRecordArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryPledgeRecordsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<PledgeRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<PledgeRecord_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryEventRecordArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryEventRecordsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<EventRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<EventRecord_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryEoarecordArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryEoarecordsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<EoaRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<EoaRecord_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type Query_MetaArgs = {
  block?: Maybe<Block_Height>;
};

export type Subscription = {
  __typename?: 'Subscription';
  factoryRecord?: Maybe<FactoryRecord>;
  factoryRecords: Array<FactoryRecord>;
  commonGoodRecord?: Maybe<CommonGoodRecord>;
  commonGoodRecords: Array<CommonGoodRecord>;
  pledgeRecord?: Maybe<PledgeRecord>;
  pledgeRecords: Array<PledgeRecord>;
  eventRecord?: Maybe<EventRecord>;
  eventRecords: Array<EventRecord>;
  eoarecord?: Maybe<EoaRecord>;
  eoarecords: Array<EoaRecord>;
  /** Access to subgraph metadata */
  _meta?: Maybe<_Meta_>;
};


export type SubscriptionFactoryRecordArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionFactoryRecordsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<FactoryRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<FactoryRecord_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionCommonGoodRecordArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionCommonGoodRecordsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<CommonGoodRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<CommonGoodRecord_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionPledgeRecordArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionPledgeRecordsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<PledgeRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<PledgeRecord_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionEventRecordArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionEventRecordsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<EventRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<EventRecord_Filter>;
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionEoarecordArgs = {
  id: Scalars['ID'];
  block?: Maybe<Block_Height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionEoarecordsArgs = {
  skip?: Maybe<Scalars['Int']>;
  first?: Maybe<Scalars['Int']>;
  orderBy?: Maybe<EoaRecord_OrderBy>;
  orderDirection?: Maybe<OrderDirection>;
  where?: Maybe<EoaRecord_Filter>;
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
  & { commonGoodRecords: Array<(
    { __typename?: 'CommonGoodRecord' }
    & Pick<CommonGoodRecord, 'id' | 'contractAddress' | 'judge' | 'lastUpdateTime'>
    & { initialiser: (
      { __typename?: 'EOARecord' }
      & Pick<EoaRecord, 'id'>
    ) }
  )> }
);

export type CommonGoodProcessesQueryVariables = Exact<{ [key: string]: never; }>;


export type CommonGoodProcessesQuery = (
  { __typename?: 'Query' }
  & { commonGoodRecords: Array<(
    { __typename?: 'CommonGoodRecord' }
    & Pick<CommonGoodRecord, 'id' | 'contractAddress' | 'judge' | 'lastUpdateTime'>
    & { initialiser: (
      { __typename?: 'EOARecord' }
      & Pick<EoaRecord, 'id'>
    ) }
  )> }
);


export const OnCommonGoodProcessesDocument = gql`
    subscription OnCommonGoodProcesses {
  commonGoodRecords(orderBy: lastUpdateTime, orderDirection: desc) {
    id
    contractAddress
    initialiser {
      id
    }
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
  commonGoodRecords(orderBy: lastUpdateTime, orderDirection: desc) {
    id
    contractAddress
    initialiser {
      id
    }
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