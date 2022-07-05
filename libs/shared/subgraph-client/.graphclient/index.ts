// @ts-nocheck
import { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
import { gql } from '@graphql-mesh/utils';

export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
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

export type AnnouncementEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  CID: Scalars['Bytes'];
  message: Scalars['String'];
  by: EoaRecord;
};

export type AnnouncementEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  CID?: InputMaybe<Scalars['Bytes']>;
  CID_not?: InputMaybe<Scalars['Bytes']>;
  CID_in?: InputMaybe<Array<Scalars['Bytes']>>;
  CID_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  CID_contains?: InputMaybe<Scalars['Bytes']>;
  CID_not_contains?: InputMaybe<Scalars['Bytes']>;
  message?: InputMaybe<Scalars['String']>;
  message_not?: InputMaybe<Scalars['String']>;
  message_gt?: InputMaybe<Scalars['String']>;
  message_lt?: InputMaybe<Scalars['String']>;
  message_gte?: InputMaybe<Scalars['String']>;
  message_lte?: InputMaybe<Scalars['String']>;
  message_in?: InputMaybe<Array<Scalars['String']>>;
  message_not_in?: InputMaybe<Array<Scalars['String']>>;
  message_contains?: InputMaybe<Scalars['String']>;
  message_contains_nocase?: InputMaybe<Scalars['String']>;
  message_not_contains?: InputMaybe<Scalars['String']>;
  message_not_contains_nocase?: InputMaybe<Scalars['String']>;
  message_starts_with?: InputMaybe<Scalars['String']>;
  message_starts_with_nocase?: InputMaybe<Scalars['String']>;
  message_not_starts_with?: InputMaybe<Scalars['String']>;
  message_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  message_ends_with?: InputMaybe<Scalars['String']>;
  message_ends_with_nocase?: InputMaybe<Scalars['String']>;
  message_not_ends_with?: InputMaybe<Scalars['String']>;
  message_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type AnnouncementEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'CID'
  | 'message'
  | 'by';

export type BlockChangedFilter = {
  number_gte: Scalars['Int'];
};

export type Block_height = {
  hash?: InputMaybe<Scalars['Bytes']>;
  number?: InputMaybe<Scalars['Int']>;
  number_gte?: InputMaybe<Scalars['Int']>;
};

export type CommonGoodCreatedEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  factory: FactoryRecord;
  commonGood: CommonGoodRecord;
  CID: Scalars['Bytes'];
  contents: Scalars['String'];
  by: EoaRecord;
};

export type CommonGoodCreatedEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  factory?: InputMaybe<Scalars['String']>;
  factory_not?: InputMaybe<Scalars['String']>;
  factory_gt?: InputMaybe<Scalars['String']>;
  factory_lt?: InputMaybe<Scalars['String']>;
  factory_gte?: InputMaybe<Scalars['String']>;
  factory_lte?: InputMaybe<Scalars['String']>;
  factory_in?: InputMaybe<Array<Scalars['String']>>;
  factory_not_in?: InputMaybe<Array<Scalars['String']>>;
  factory_contains?: InputMaybe<Scalars['String']>;
  factory_contains_nocase?: InputMaybe<Scalars['String']>;
  factory_not_contains?: InputMaybe<Scalars['String']>;
  factory_not_contains_nocase?: InputMaybe<Scalars['String']>;
  factory_starts_with?: InputMaybe<Scalars['String']>;
  factory_starts_with_nocase?: InputMaybe<Scalars['String']>;
  factory_not_starts_with?: InputMaybe<Scalars['String']>;
  factory_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  factory_ends_with?: InputMaybe<Scalars['String']>;
  factory_ends_with_nocase?: InputMaybe<Scalars['String']>;
  factory_not_ends_with?: InputMaybe<Scalars['String']>;
  factory_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  CID?: InputMaybe<Scalars['Bytes']>;
  CID_not?: InputMaybe<Scalars['Bytes']>;
  CID_in?: InputMaybe<Array<Scalars['Bytes']>>;
  CID_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  CID_contains?: InputMaybe<Scalars['Bytes']>;
  CID_not_contains?: InputMaybe<Scalars['Bytes']>;
  contents?: InputMaybe<Scalars['String']>;
  contents_not?: InputMaybe<Scalars['String']>;
  contents_gt?: InputMaybe<Scalars['String']>;
  contents_lt?: InputMaybe<Scalars['String']>;
  contents_gte?: InputMaybe<Scalars['String']>;
  contents_lte?: InputMaybe<Scalars['String']>;
  contents_in?: InputMaybe<Array<Scalars['String']>>;
  contents_not_in?: InputMaybe<Array<Scalars['String']>>;
  contents_contains?: InputMaybe<Scalars['String']>;
  contents_contains_nocase?: InputMaybe<Scalars['String']>;
  contents_not_contains?: InputMaybe<Scalars['String']>;
  contents_not_contains_nocase?: InputMaybe<Scalars['String']>;
  contents_starts_with?: InputMaybe<Scalars['String']>;
  contents_starts_with_nocase?: InputMaybe<Scalars['String']>;
  contents_not_starts_with?: InputMaybe<Scalars['String']>;
  contents_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  contents_ends_with?: InputMaybe<Scalars['String']>;
  contents_ends_with_nocase?: InputMaybe<Scalars['String']>;
  contents_not_ends_with?: InputMaybe<Scalars['String']>;
  contents_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type CommonGoodCreatedEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'factory'
  | 'commonGood'
  | 'CID'
  | 'contents'
  | 'by';

export type CommonGoodEventRecord = {
  id: Scalars['ID'];
  commonGood: CommonGoodRecord;
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  created?: Maybe<CommonGoodCreatedEvent>;
  pledged?: Maybe<PledgeEvent>;
  withdrew?: Maybe<PledgeWithdrawnEvent>;
  verdict?: Maybe<VerdictEvent>;
  fundRaisingTimedOut?: Maybe<FundRaisingTimedOutEvent>;
  judgementTimedOut?: Maybe<JudgeEvaluationTimedOutEvent>;
  claimed?: Maybe<FundsClaimedEvent>;
  announcement?: Maybe<AnnouncementEvent>;
  metadata?: Maybe<MetadataUpdatedEvent>;
};

export type CommonGoodEventRecord_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  created?: InputMaybe<Scalars['String']>;
  created_not?: InputMaybe<Scalars['String']>;
  created_gt?: InputMaybe<Scalars['String']>;
  created_lt?: InputMaybe<Scalars['String']>;
  created_gte?: InputMaybe<Scalars['String']>;
  created_lte?: InputMaybe<Scalars['String']>;
  created_in?: InputMaybe<Array<Scalars['String']>>;
  created_not_in?: InputMaybe<Array<Scalars['String']>>;
  created_contains?: InputMaybe<Scalars['String']>;
  created_contains_nocase?: InputMaybe<Scalars['String']>;
  created_not_contains?: InputMaybe<Scalars['String']>;
  created_not_contains_nocase?: InputMaybe<Scalars['String']>;
  created_starts_with?: InputMaybe<Scalars['String']>;
  created_starts_with_nocase?: InputMaybe<Scalars['String']>;
  created_not_starts_with?: InputMaybe<Scalars['String']>;
  created_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  created_ends_with?: InputMaybe<Scalars['String']>;
  created_ends_with_nocase?: InputMaybe<Scalars['String']>;
  created_not_ends_with?: InputMaybe<Scalars['String']>;
  created_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledged?: InputMaybe<Scalars['String']>;
  pledged_not?: InputMaybe<Scalars['String']>;
  pledged_gt?: InputMaybe<Scalars['String']>;
  pledged_lt?: InputMaybe<Scalars['String']>;
  pledged_gte?: InputMaybe<Scalars['String']>;
  pledged_lte?: InputMaybe<Scalars['String']>;
  pledged_in?: InputMaybe<Array<Scalars['String']>>;
  pledged_not_in?: InputMaybe<Array<Scalars['String']>>;
  pledged_contains?: InputMaybe<Scalars['String']>;
  pledged_contains_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_contains?: InputMaybe<Scalars['String']>;
  pledged_not_contains_nocase?: InputMaybe<Scalars['String']>;
  pledged_starts_with?: InputMaybe<Scalars['String']>;
  pledged_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_starts_with?: InputMaybe<Scalars['String']>;
  pledged_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_ends_with?: InputMaybe<Scalars['String']>;
  pledged_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_ends_with?: InputMaybe<Scalars['String']>;
  pledged_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew?: InputMaybe<Scalars['String']>;
  withdrew_not?: InputMaybe<Scalars['String']>;
  withdrew_gt?: InputMaybe<Scalars['String']>;
  withdrew_lt?: InputMaybe<Scalars['String']>;
  withdrew_gte?: InputMaybe<Scalars['String']>;
  withdrew_lte?: InputMaybe<Scalars['String']>;
  withdrew_in?: InputMaybe<Array<Scalars['String']>>;
  withdrew_not_in?: InputMaybe<Array<Scalars['String']>>;
  withdrew_contains?: InputMaybe<Scalars['String']>;
  withdrew_contains_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_contains?: InputMaybe<Scalars['String']>;
  withdrew_not_contains_nocase?: InputMaybe<Scalars['String']>;
  withdrew_starts_with?: InputMaybe<Scalars['String']>;
  withdrew_starts_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_starts_with?: InputMaybe<Scalars['String']>;
  withdrew_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_ends_with?: InputMaybe<Scalars['String']>;
  withdrew_ends_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_ends_with?: InputMaybe<Scalars['String']>;
  withdrew_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  verdict?: InputMaybe<Scalars['String']>;
  verdict_not?: InputMaybe<Scalars['String']>;
  verdict_gt?: InputMaybe<Scalars['String']>;
  verdict_lt?: InputMaybe<Scalars['String']>;
  verdict_gte?: InputMaybe<Scalars['String']>;
  verdict_lte?: InputMaybe<Scalars['String']>;
  verdict_in?: InputMaybe<Array<Scalars['String']>>;
  verdict_not_in?: InputMaybe<Array<Scalars['String']>>;
  verdict_contains?: InputMaybe<Scalars['String']>;
  verdict_contains_nocase?: InputMaybe<Scalars['String']>;
  verdict_not_contains?: InputMaybe<Scalars['String']>;
  verdict_not_contains_nocase?: InputMaybe<Scalars['String']>;
  verdict_starts_with?: InputMaybe<Scalars['String']>;
  verdict_starts_with_nocase?: InputMaybe<Scalars['String']>;
  verdict_not_starts_with?: InputMaybe<Scalars['String']>;
  verdict_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  verdict_ends_with?: InputMaybe<Scalars['String']>;
  verdict_ends_with_nocase?: InputMaybe<Scalars['String']>;
  verdict_not_ends_with?: InputMaybe<Scalars['String']>;
  verdict_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_not?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_gt?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_lt?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_gte?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_lte?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_in?: InputMaybe<Array<Scalars['String']>>;
  fundRaisingTimedOut_not_in?: InputMaybe<Array<Scalars['String']>>;
  fundRaisingTimedOut_contains?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_contains_nocase?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_not_contains?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_not_contains_nocase?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_starts_with?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_starts_with_nocase?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_not_starts_with?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_ends_with?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_ends_with_nocase?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_not_ends_with?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  judgementTimedOut?: InputMaybe<Scalars['String']>;
  judgementTimedOut_not?: InputMaybe<Scalars['String']>;
  judgementTimedOut_gt?: InputMaybe<Scalars['String']>;
  judgementTimedOut_lt?: InputMaybe<Scalars['String']>;
  judgementTimedOut_gte?: InputMaybe<Scalars['String']>;
  judgementTimedOut_lte?: InputMaybe<Scalars['String']>;
  judgementTimedOut_in?: InputMaybe<Array<Scalars['String']>>;
  judgementTimedOut_not_in?: InputMaybe<Array<Scalars['String']>>;
  judgementTimedOut_contains?: InputMaybe<Scalars['String']>;
  judgementTimedOut_contains_nocase?: InputMaybe<Scalars['String']>;
  judgementTimedOut_not_contains?: InputMaybe<Scalars['String']>;
  judgementTimedOut_not_contains_nocase?: InputMaybe<Scalars['String']>;
  judgementTimedOut_starts_with?: InputMaybe<Scalars['String']>;
  judgementTimedOut_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judgementTimedOut_not_starts_with?: InputMaybe<Scalars['String']>;
  judgementTimedOut_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judgementTimedOut_ends_with?: InputMaybe<Scalars['String']>;
  judgementTimedOut_ends_with_nocase?: InputMaybe<Scalars['String']>;
  judgementTimedOut_not_ends_with?: InputMaybe<Scalars['String']>;
  judgementTimedOut_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  claimed?: InputMaybe<Scalars['String']>;
  claimed_not?: InputMaybe<Scalars['String']>;
  claimed_gt?: InputMaybe<Scalars['String']>;
  claimed_lt?: InputMaybe<Scalars['String']>;
  claimed_gte?: InputMaybe<Scalars['String']>;
  claimed_lte?: InputMaybe<Scalars['String']>;
  claimed_in?: InputMaybe<Array<Scalars['String']>>;
  claimed_not_in?: InputMaybe<Array<Scalars['String']>>;
  claimed_contains?: InputMaybe<Scalars['String']>;
  claimed_contains_nocase?: InputMaybe<Scalars['String']>;
  claimed_not_contains?: InputMaybe<Scalars['String']>;
  claimed_not_contains_nocase?: InputMaybe<Scalars['String']>;
  claimed_starts_with?: InputMaybe<Scalars['String']>;
  claimed_starts_with_nocase?: InputMaybe<Scalars['String']>;
  claimed_not_starts_with?: InputMaybe<Scalars['String']>;
  claimed_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  claimed_ends_with?: InputMaybe<Scalars['String']>;
  claimed_ends_with_nocase?: InputMaybe<Scalars['String']>;
  claimed_not_ends_with?: InputMaybe<Scalars['String']>;
  claimed_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  announcement?: InputMaybe<Scalars['String']>;
  announcement_not?: InputMaybe<Scalars['String']>;
  announcement_gt?: InputMaybe<Scalars['String']>;
  announcement_lt?: InputMaybe<Scalars['String']>;
  announcement_gte?: InputMaybe<Scalars['String']>;
  announcement_lte?: InputMaybe<Scalars['String']>;
  announcement_in?: InputMaybe<Array<Scalars['String']>>;
  announcement_not_in?: InputMaybe<Array<Scalars['String']>>;
  announcement_contains?: InputMaybe<Scalars['String']>;
  announcement_contains_nocase?: InputMaybe<Scalars['String']>;
  announcement_not_contains?: InputMaybe<Scalars['String']>;
  announcement_not_contains_nocase?: InputMaybe<Scalars['String']>;
  announcement_starts_with?: InputMaybe<Scalars['String']>;
  announcement_starts_with_nocase?: InputMaybe<Scalars['String']>;
  announcement_not_starts_with?: InputMaybe<Scalars['String']>;
  announcement_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  announcement_ends_with?: InputMaybe<Scalars['String']>;
  announcement_ends_with_nocase?: InputMaybe<Scalars['String']>;
  announcement_not_ends_with?: InputMaybe<Scalars['String']>;
  announcement_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  metadata?: InputMaybe<Scalars['String']>;
  metadata_not?: InputMaybe<Scalars['String']>;
  metadata_gt?: InputMaybe<Scalars['String']>;
  metadata_lt?: InputMaybe<Scalars['String']>;
  metadata_gte?: InputMaybe<Scalars['String']>;
  metadata_lte?: InputMaybe<Scalars['String']>;
  metadata_in?: InputMaybe<Array<Scalars['String']>>;
  metadata_not_in?: InputMaybe<Array<Scalars['String']>>;
  metadata_contains?: InputMaybe<Scalars['String']>;
  metadata_contains_nocase?: InputMaybe<Scalars['String']>;
  metadata_not_contains?: InputMaybe<Scalars['String']>;
  metadata_not_contains_nocase?: InputMaybe<Scalars['String']>;
  metadata_starts_with?: InputMaybe<Scalars['String']>;
  metadata_starts_with_nocase?: InputMaybe<Scalars['String']>;
  metadata_not_starts_with?: InputMaybe<Scalars['String']>;
  metadata_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  metadata_ends_with?: InputMaybe<Scalars['String']>;
  metadata_ends_with_nocase?: InputMaybe<Scalars['String']>;
  metadata_not_ends_with?: InputMaybe<Scalars['String']>;
  metadata_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type CommonGoodEventRecord_orderBy =
  | 'id'
  | 'commonGood'
  | 'txHash'
  | 'timestamp'
  | 'created'
  | 'pledged'
  | 'withdrew'
  | 'verdict'
  | 'fundRaisingTimedOut'
  | 'judgementTimedOut'
  | 'claimed'
  | 'announcement'
  | 'metadata';

export type CommonGoodRecord = {
  id: Scalars['ID'];
  contractAddress: Scalars['Bytes'];
  initializerAddress: Scalars['Bytes'];
  operatorAddress: Scalars['Bytes'];
  judge: EoaRecord;
  metadataCID: Scalars['Bytes'];
  metadataContents: Scalars['String'];
  minPledgeAmount: Scalars['BigInt'];
  fundingDueAt: Scalars['BigInt'];
  verdictDueAt: Scalars['BigInt'];
  pledgeTokenAddress: Scalars['Bytes'];
  factory: FactoryRecord;
  createdAt: Scalars['BigInt'];
  state: CommonGoodRecordState;
  raisedAmount: Scalars['BigInt'];
  withdrawnAmount: Scalars['BigInt'];
  balance: Scalars['BigInt'];
  pledges: Array<PledgeRecord>;
  pledgerCount: Scalars['Int'];
  withdrawnPledgerCount: Scalars['Int'];
  createdEvent: CommonGoodCreatedEvent;
  pledgeWithdrawEvents: Array<PledgeWithdrawnEvent>;
  pledgeEvents: Array<PledgeEvent>;
  verdictEvent?: Maybe<VerdictEvent>;
  fundRaisingTimedOutEvent?: Maybe<FundRaisingTimedOutEvent>;
  judgementTimedOutEvent?: Maybe<JudgeEvaluationTimedOutEvent>;
  claimedEvent?: Maybe<FundsClaimedEvent>;
  events: Array<CommonGoodEventRecord>;
  winner?: Maybe<Scalars['Bytes']>;
  lastUpdateTime: Scalars['BigInt'];
};


export type CommonGoodRecordpledgesArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeRecord_filter>;
};


export type CommonGoodRecordpledgeWithdrawEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeWithdrawnEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeWithdrawnEvent_filter>;
};


export type CommonGoodRecordpledgeEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEvent_filter>;
};


export type CommonGoodRecordeventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodEventRecord_filter>;
};

export type CommonGoodRecordState =
  | 'FUND_RAISING'
  | 'FUND_RAISING_TIMED_OUT'
  | 'JUDGE_EVALUATION'
  | 'JUDGE_EVALUATION_TIMED_OUT'
  | 'JUDGE_DENIED'
  | 'JUDGE_APPROVED'
  | 'FUNDS_CLAIMED';

export type CommonGoodRecord_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  contractAddress?: InputMaybe<Scalars['Bytes']>;
  contractAddress_not?: InputMaybe<Scalars['Bytes']>;
  contractAddress_in?: InputMaybe<Array<Scalars['Bytes']>>;
  contractAddress_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  contractAddress_contains?: InputMaybe<Scalars['Bytes']>;
  contractAddress_not_contains?: InputMaybe<Scalars['Bytes']>;
  initializerAddress?: InputMaybe<Scalars['Bytes']>;
  initializerAddress_not?: InputMaybe<Scalars['Bytes']>;
  initializerAddress_in?: InputMaybe<Array<Scalars['Bytes']>>;
  initializerAddress_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  initializerAddress_contains?: InputMaybe<Scalars['Bytes']>;
  initializerAddress_not_contains?: InputMaybe<Scalars['Bytes']>;
  operatorAddress?: InputMaybe<Scalars['Bytes']>;
  operatorAddress_not?: InputMaybe<Scalars['Bytes']>;
  operatorAddress_in?: InputMaybe<Array<Scalars['Bytes']>>;
  operatorAddress_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  operatorAddress_contains?: InputMaybe<Scalars['Bytes']>;
  operatorAddress_not_contains?: InputMaybe<Scalars['Bytes']>;
  judge?: InputMaybe<Scalars['String']>;
  judge_not?: InputMaybe<Scalars['String']>;
  judge_gt?: InputMaybe<Scalars['String']>;
  judge_lt?: InputMaybe<Scalars['String']>;
  judge_gte?: InputMaybe<Scalars['String']>;
  judge_lte?: InputMaybe<Scalars['String']>;
  judge_in?: InputMaybe<Array<Scalars['String']>>;
  judge_not_in?: InputMaybe<Array<Scalars['String']>>;
  judge_contains?: InputMaybe<Scalars['String']>;
  judge_contains_nocase?: InputMaybe<Scalars['String']>;
  judge_not_contains?: InputMaybe<Scalars['String']>;
  judge_not_contains_nocase?: InputMaybe<Scalars['String']>;
  judge_starts_with?: InputMaybe<Scalars['String']>;
  judge_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judge_not_starts_with?: InputMaybe<Scalars['String']>;
  judge_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judge_ends_with?: InputMaybe<Scalars['String']>;
  judge_ends_with_nocase?: InputMaybe<Scalars['String']>;
  judge_not_ends_with?: InputMaybe<Scalars['String']>;
  judge_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  metadataCID?: InputMaybe<Scalars['Bytes']>;
  metadataCID_not?: InputMaybe<Scalars['Bytes']>;
  metadataCID_in?: InputMaybe<Array<Scalars['Bytes']>>;
  metadataCID_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  metadataCID_contains?: InputMaybe<Scalars['Bytes']>;
  metadataCID_not_contains?: InputMaybe<Scalars['Bytes']>;
  metadataContents?: InputMaybe<Scalars['String']>;
  metadataContents_not?: InputMaybe<Scalars['String']>;
  metadataContents_gt?: InputMaybe<Scalars['String']>;
  metadataContents_lt?: InputMaybe<Scalars['String']>;
  metadataContents_gte?: InputMaybe<Scalars['String']>;
  metadataContents_lte?: InputMaybe<Scalars['String']>;
  metadataContents_in?: InputMaybe<Array<Scalars['String']>>;
  metadataContents_not_in?: InputMaybe<Array<Scalars['String']>>;
  metadataContents_contains?: InputMaybe<Scalars['String']>;
  metadataContents_contains_nocase?: InputMaybe<Scalars['String']>;
  metadataContents_not_contains?: InputMaybe<Scalars['String']>;
  metadataContents_not_contains_nocase?: InputMaybe<Scalars['String']>;
  metadataContents_starts_with?: InputMaybe<Scalars['String']>;
  metadataContents_starts_with_nocase?: InputMaybe<Scalars['String']>;
  metadataContents_not_starts_with?: InputMaybe<Scalars['String']>;
  metadataContents_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  metadataContents_ends_with?: InputMaybe<Scalars['String']>;
  metadataContents_ends_with_nocase?: InputMaybe<Scalars['String']>;
  metadataContents_not_ends_with?: InputMaybe<Scalars['String']>;
  metadataContents_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  minPledgeAmount?: InputMaybe<Scalars['BigInt']>;
  minPledgeAmount_not?: InputMaybe<Scalars['BigInt']>;
  minPledgeAmount_gt?: InputMaybe<Scalars['BigInt']>;
  minPledgeAmount_lt?: InputMaybe<Scalars['BigInt']>;
  minPledgeAmount_gte?: InputMaybe<Scalars['BigInt']>;
  minPledgeAmount_lte?: InputMaybe<Scalars['BigInt']>;
  minPledgeAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  minPledgeAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  fundingDueAt?: InputMaybe<Scalars['BigInt']>;
  fundingDueAt_not?: InputMaybe<Scalars['BigInt']>;
  fundingDueAt_gt?: InputMaybe<Scalars['BigInt']>;
  fundingDueAt_lt?: InputMaybe<Scalars['BigInt']>;
  fundingDueAt_gte?: InputMaybe<Scalars['BigInt']>;
  fundingDueAt_lte?: InputMaybe<Scalars['BigInt']>;
  fundingDueAt_in?: InputMaybe<Array<Scalars['BigInt']>>;
  fundingDueAt_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  verdictDueAt?: InputMaybe<Scalars['BigInt']>;
  verdictDueAt_not?: InputMaybe<Scalars['BigInt']>;
  verdictDueAt_gt?: InputMaybe<Scalars['BigInt']>;
  verdictDueAt_lt?: InputMaybe<Scalars['BigInt']>;
  verdictDueAt_gte?: InputMaybe<Scalars['BigInt']>;
  verdictDueAt_lte?: InputMaybe<Scalars['BigInt']>;
  verdictDueAt_in?: InputMaybe<Array<Scalars['BigInt']>>;
  verdictDueAt_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeTokenAddress?: InputMaybe<Scalars['Bytes']>;
  pledgeTokenAddress_not?: InputMaybe<Scalars['Bytes']>;
  pledgeTokenAddress_in?: InputMaybe<Array<Scalars['Bytes']>>;
  pledgeTokenAddress_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  pledgeTokenAddress_contains?: InputMaybe<Scalars['Bytes']>;
  pledgeTokenAddress_not_contains?: InputMaybe<Scalars['Bytes']>;
  factory?: InputMaybe<Scalars['String']>;
  factory_not?: InputMaybe<Scalars['String']>;
  factory_gt?: InputMaybe<Scalars['String']>;
  factory_lt?: InputMaybe<Scalars['String']>;
  factory_gte?: InputMaybe<Scalars['String']>;
  factory_lte?: InputMaybe<Scalars['String']>;
  factory_in?: InputMaybe<Array<Scalars['String']>>;
  factory_not_in?: InputMaybe<Array<Scalars['String']>>;
  factory_contains?: InputMaybe<Scalars['String']>;
  factory_contains_nocase?: InputMaybe<Scalars['String']>;
  factory_not_contains?: InputMaybe<Scalars['String']>;
  factory_not_contains_nocase?: InputMaybe<Scalars['String']>;
  factory_starts_with?: InputMaybe<Scalars['String']>;
  factory_starts_with_nocase?: InputMaybe<Scalars['String']>;
  factory_not_starts_with?: InputMaybe<Scalars['String']>;
  factory_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  factory_ends_with?: InputMaybe<Scalars['String']>;
  factory_ends_with_nocase?: InputMaybe<Scalars['String']>;
  factory_not_ends_with?: InputMaybe<Scalars['String']>;
  factory_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  createdAt?: InputMaybe<Scalars['BigInt']>;
  createdAt_not?: InputMaybe<Scalars['BigInt']>;
  createdAt_gt?: InputMaybe<Scalars['BigInt']>;
  createdAt_lt?: InputMaybe<Scalars['BigInt']>;
  createdAt_gte?: InputMaybe<Scalars['BigInt']>;
  createdAt_lte?: InputMaybe<Scalars['BigInt']>;
  createdAt_in?: InputMaybe<Array<Scalars['BigInt']>>;
  createdAt_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  state?: InputMaybe<CommonGoodRecordState>;
  state_not?: InputMaybe<CommonGoodRecordState>;
  state_in?: InputMaybe<Array<CommonGoodRecordState>>;
  state_not_in?: InputMaybe<Array<CommonGoodRecordState>>;
  raisedAmount?: InputMaybe<Scalars['BigInt']>;
  raisedAmount_not?: InputMaybe<Scalars['BigInt']>;
  raisedAmount_gt?: InputMaybe<Scalars['BigInt']>;
  raisedAmount_lt?: InputMaybe<Scalars['BigInt']>;
  raisedAmount_gte?: InputMaybe<Scalars['BigInt']>;
  raisedAmount_lte?: InputMaybe<Scalars['BigInt']>;
  raisedAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  raisedAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  withdrawnAmount?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_not?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_gt?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_lt?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_gte?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_lte?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  withdrawnAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  balance?: InputMaybe<Scalars['BigInt']>;
  balance_not?: InputMaybe<Scalars['BigInt']>;
  balance_gt?: InputMaybe<Scalars['BigInt']>;
  balance_lt?: InputMaybe<Scalars['BigInt']>;
  balance_gte?: InputMaybe<Scalars['BigInt']>;
  balance_lte?: InputMaybe<Scalars['BigInt']>;
  balance_in?: InputMaybe<Array<Scalars['BigInt']>>;
  balance_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgerCount?: InputMaybe<Scalars['Int']>;
  pledgerCount_not?: InputMaybe<Scalars['Int']>;
  pledgerCount_gt?: InputMaybe<Scalars['Int']>;
  pledgerCount_lt?: InputMaybe<Scalars['Int']>;
  pledgerCount_gte?: InputMaybe<Scalars['Int']>;
  pledgerCount_lte?: InputMaybe<Scalars['Int']>;
  pledgerCount_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgerCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrawnPledgerCount?: InputMaybe<Scalars['Int']>;
  withdrawnPledgerCount_not?: InputMaybe<Scalars['Int']>;
  withdrawnPledgerCount_gt?: InputMaybe<Scalars['Int']>;
  withdrawnPledgerCount_lt?: InputMaybe<Scalars['Int']>;
  withdrawnPledgerCount_gte?: InputMaybe<Scalars['Int']>;
  withdrawnPledgerCount_lte?: InputMaybe<Scalars['Int']>;
  withdrawnPledgerCount_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrawnPledgerCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  winner?: InputMaybe<Scalars['Bytes']>;
  winner_not?: InputMaybe<Scalars['Bytes']>;
  winner_in?: InputMaybe<Array<Scalars['Bytes']>>;
  winner_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  winner_contains?: InputMaybe<Scalars['Bytes']>;
  winner_not_contains?: InputMaybe<Scalars['Bytes']>;
  lastUpdateTime?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_not?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_gt?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_lt?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_gte?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_lte?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_in?: InputMaybe<Array<Scalars['BigInt']>>;
  lastUpdateTime_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type CommonGoodRecord_orderBy =
  | 'id'
  | 'contractAddress'
  | 'initializerAddress'
  | 'operatorAddress'
  | 'judge'
  | 'metadataCID'
  | 'metadataContents'
  | 'minPledgeAmount'
  | 'fundingDueAt'
  | 'verdictDueAt'
  | 'pledgeTokenAddress'
  | 'factory'
  | 'createdAt'
  | 'state'
  | 'raisedAmount'
  | 'withdrawnAmount'
  | 'balance'
  | 'pledges'
  | 'pledgerCount'
  | 'withdrawnPledgerCount'
  | 'createdEvent'
  | 'pledgeWithdrawEvents'
  | 'pledgeEvents'
  | 'verdictEvent'
  | 'fundRaisingTimedOutEvent'
  | 'judgementTimedOutEvent'
  | 'claimedEvent'
  | 'events'
  | 'winner'
  | 'lastUpdateTime';

export type EoaEventRecord = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  by: EoaRecord;
  timestamp: Scalars['BigInt'];
  created?: Maybe<CommonGoodCreatedEvent>;
  pledged?: Maybe<PledgeEvent>;
  withdrew?: Maybe<PledgeWithdrawnEvent>;
  verdict?: Maybe<VerdictEvent>;
  claimed?: Maybe<FundsClaimedEvent>;
  judgeMissedVerdict?: Maybe<JudgeEvaluationTimedOutEvent>;
  operatorMissedFundraising?: Maybe<FundRaisingTimedOutEvent>;
  updated?: Maybe<MetadataUpdatedEvent>;
  announced?: Maybe<AnnouncementEvent>;
};

export type EoaEventRecord_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  created?: InputMaybe<Scalars['String']>;
  created_not?: InputMaybe<Scalars['String']>;
  created_gt?: InputMaybe<Scalars['String']>;
  created_lt?: InputMaybe<Scalars['String']>;
  created_gte?: InputMaybe<Scalars['String']>;
  created_lte?: InputMaybe<Scalars['String']>;
  created_in?: InputMaybe<Array<Scalars['String']>>;
  created_not_in?: InputMaybe<Array<Scalars['String']>>;
  created_contains?: InputMaybe<Scalars['String']>;
  created_contains_nocase?: InputMaybe<Scalars['String']>;
  created_not_contains?: InputMaybe<Scalars['String']>;
  created_not_contains_nocase?: InputMaybe<Scalars['String']>;
  created_starts_with?: InputMaybe<Scalars['String']>;
  created_starts_with_nocase?: InputMaybe<Scalars['String']>;
  created_not_starts_with?: InputMaybe<Scalars['String']>;
  created_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  created_ends_with?: InputMaybe<Scalars['String']>;
  created_ends_with_nocase?: InputMaybe<Scalars['String']>;
  created_not_ends_with?: InputMaybe<Scalars['String']>;
  created_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledged?: InputMaybe<Scalars['String']>;
  pledged_not?: InputMaybe<Scalars['String']>;
  pledged_gt?: InputMaybe<Scalars['String']>;
  pledged_lt?: InputMaybe<Scalars['String']>;
  pledged_gte?: InputMaybe<Scalars['String']>;
  pledged_lte?: InputMaybe<Scalars['String']>;
  pledged_in?: InputMaybe<Array<Scalars['String']>>;
  pledged_not_in?: InputMaybe<Array<Scalars['String']>>;
  pledged_contains?: InputMaybe<Scalars['String']>;
  pledged_contains_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_contains?: InputMaybe<Scalars['String']>;
  pledged_not_contains_nocase?: InputMaybe<Scalars['String']>;
  pledged_starts_with?: InputMaybe<Scalars['String']>;
  pledged_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_starts_with?: InputMaybe<Scalars['String']>;
  pledged_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_ends_with?: InputMaybe<Scalars['String']>;
  pledged_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_ends_with?: InputMaybe<Scalars['String']>;
  pledged_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew?: InputMaybe<Scalars['String']>;
  withdrew_not?: InputMaybe<Scalars['String']>;
  withdrew_gt?: InputMaybe<Scalars['String']>;
  withdrew_lt?: InputMaybe<Scalars['String']>;
  withdrew_gte?: InputMaybe<Scalars['String']>;
  withdrew_lte?: InputMaybe<Scalars['String']>;
  withdrew_in?: InputMaybe<Array<Scalars['String']>>;
  withdrew_not_in?: InputMaybe<Array<Scalars['String']>>;
  withdrew_contains?: InputMaybe<Scalars['String']>;
  withdrew_contains_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_contains?: InputMaybe<Scalars['String']>;
  withdrew_not_contains_nocase?: InputMaybe<Scalars['String']>;
  withdrew_starts_with?: InputMaybe<Scalars['String']>;
  withdrew_starts_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_starts_with?: InputMaybe<Scalars['String']>;
  withdrew_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_ends_with?: InputMaybe<Scalars['String']>;
  withdrew_ends_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_ends_with?: InputMaybe<Scalars['String']>;
  withdrew_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  verdict?: InputMaybe<Scalars['String']>;
  verdict_not?: InputMaybe<Scalars['String']>;
  verdict_gt?: InputMaybe<Scalars['String']>;
  verdict_lt?: InputMaybe<Scalars['String']>;
  verdict_gte?: InputMaybe<Scalars['String']>;
  verdict_lte?: InputMaybe<Scalars['String']>;
  verdict_in?: InputMaybe<Array<Scalars['String']>>;
  verdict_not_in?: InputMaybe<Array<Scalars['String']>>;
  verdict_contains?: InputMaybe<Scalars['String']>;
  verdict_contains_nocase?: InputMaybe<Scalars['String']>;
  verdict_not_contains?: InputMaybe<Scalars['String']>;
  verdict_not_contains_nocase?: InputMaybe<Scalars['String']>;
  verdict_starts_with?: InputMaybe<Scalars['String']>;
  verdict_starts_with_nocase?: InputMaybe<Scalars['String']>;
  verdict_not_starts_with?: InputMaybe<Scalars['String']>;
  verdict_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  verdict_ends_with?: InputMaybe<Scalars['String']>;
  verdict_ends_with_nocase?: InputMaybe<Scalars['String']>;
  verdict_not_ends_with?: InputMaybe<Scalars['String']>;
  verdict_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  claimed?: InputMaybe<Scalars['String']>;
  claimed_not?: InputMaybe<Scalars['String']>;
  claimed_gt?: InputMaybe<Scalars['String']>;
  claimed_lt?: InputMaybe<Scalars['String']>;
  claimed_gte?: InputMaybe<Scalars['String']>;
  claimed_lte?: InputMaybe<Scalars['String']>;
  claimed_in?: InputMaybe<Array<Scalars['String']>>;
  claimed_not_in?: InputMaybe<Array<Scalars['String']>>;
  claimed_contains?: InputMaybe<Scalars['String']>;
  claimed_contains_nocase?: InputMaybe<Scalars['String']>;
  claimed_not_contains?: InputMaybe<Scalars['String']>;
  claimed_not_contains_nocase?: InputMaybe<Scalars['String']>;
  claimed_starts_with?: InputMaybe<Scalars['String']>;
  claimed_starts_with_nocase?: InputMaybe<Scalars['String']>;
  claimed_not_starts_with?: InputMaybe<Scalars['String']>;
  claimed_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  claimed_ends_with?: InputMaybe<Scalars['String']>;
  claimed_ends_with_nocase?: InputMaybe<Scalars['String']>;
  claimed_not_ends_with?: InputMaybe<Scalars['String']>;
  claimed_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_not?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_gt?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_lt?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_gte?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_lte?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_in?: InputMaybe<Array<Scalars['String']>>;
  judgeMissedVerdict_not_in?: InputMaybe<Array<Scalars['String']>>;
  judgeMissedVerdict_contains?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_contains_nocase?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_not_contains?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_not_contains_nocase?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_starts_with?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_not_starts_with?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_ends_with?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_ends_with_nocase?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_not_ends_with?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_not?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_gt?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_lt?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_gte?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_lte?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_in?: InputMaybe<Array<Scalars['String']>>;
  operatorMissedFundraising_not_in?: InputMaybe<Array<Scalars['String']>>;
  operatorMissedFundraising_contains?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_contains_nocase?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_not_contains?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_not_contains_nocase?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_starts_with?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_starts_with_nocase?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_not_starts_with?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_ends_with?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_ends_with_nocase?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_not_ends_with?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  updated?: InputMaybe<Scalars['String']>;
  updated_not?: InputMaybe<Scalars['String']>;
  updated_gt?: InputMaybe<Scalars['String']>;
  updated_lt?: InputMaybe<Scalars['String']>;
  updated_gte?: InputMaybe<Scalars['String']>;
  updated_lte?: InputMaybe<Scalars['String']>;
  updated_in?: InputMaybe<Array<Scalars['String']>>;
  updated_not_in?: InputMaybe<Array<Scalars['String']>>;
  updated_contains?: InputMaybe<Scalars['String']>;
  updated_contains_nocase?: InputMaybe<Scalars['String']>;
  updated_not_contains?: InputMaybe<Scalars['String']>;
  updated_not_contains_nocase?: InputMaybe<Scalars['String']>;
  updated_starts_with?: InputMaybe<Scalars['String']>;
  updated_starts_with_nocase?: InputMaybe<Scalars['String']>;
  updated_not_starts_with?: InputMaybe<Scalars['String']>;
  updated_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  updated_ends_with?: InputMaybe<Scalars['String']>;
  updated_ends_with_nocase?: InputMaybe<Scalars['String']>;
  updated_not_ends_with?: InputMaybe<Scalars['String']>;
  updated_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  announced?: InputMaybe<Scalars['String']>;
  announced_not?: InputMaybe<Scalars['String']>;
  announced_gt?: InputMaybe<Scalars['String']>;
  announced_lt?: InputMaybe<Scalars['String']>;
  announced_gte?: InputMaybe<Scalars['String']>;
  announced_lte?: InputMaybe<Scalars['String']>;
  announced_in?: InputMaybe<Array<Scalars['String']>>;
  announced_not_in?: InputMaybe<Array<Scalars['String']>>;
  announced_contains?: InputMaybe<Scalars['String']>;
  announced_contains_nocase?: InputMaybe<Scalars['String']>;
  announced_not_contains?: InputMaybe<Scalars['String']>;
  announced_not_contains_nocase?: InputMaybe<Scalars['String']>;
  announced_starts_with?: InputMaybe<Scalars['String']>;
  announced_starts_with_nocase?: InputMaybe<Scalars['String']>;
  announced_not_starts_with?: InputMaybe<Scalars['String']>;
  announced_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  announced_ends_with?: InputMaybe<Scalars['String']>;
  announced_ends_with_nocase?: InputMaybe<Scalars['String']>;
  announced_not_ends_with?: InputMaybe<Scalars['String']>;
  announced_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type EoaEventRecord_orderBy =
  | 'id'
  | 'txHash'
  | 'by'
  | 'timestamp'
  | 'created'
  | 'pledged'
  | 'withdrew'
  | 'verdict'
  | 'claimed'
  | 'judgeMissedVerdict'
  | 'operatorMissedFundraising'
  | 'updated'
  | 'announced';

export type EoaRecord = {
  id: Scalars['ID'];
  createdAt: Scalars['BigInt'];
  updatedAt: Scalars['BigInt'];
  pledgeCount: Scalars['Int'];
  withdrawCount: Scalars['Int'];
  pledgeBestowed: Scalars['BigInt'];
  pledgeWithdrew: Scalars['BigInt'];
  claimedTotal: Scalars['BigInt'];
  createdCount: Scalars['Int'];
  pledgedCount: Scalars['Int'];
  withdrewCount: Scalars['Int'];
  verdictCount: Scalars['Int'];
  claimedCount: Scalars['Int'];
  judgeMissedVerdictCount: Scalars['Int'];
  operatorMissedFundraisingCount: Scalars['Int'];
  updatesCount: Scalars['Int'];
  announcementCount: Scalars['Int'];
  pledges: Array<PledgeRecord>;
  createdEvents: Array<CommonGoodCreatedEvent>;
  pledgedEvents: Array<PledgeEvent>;
  withdrewEvents: Array<PledgeWithdrawnEvent>;
  verdictEvents: Array<VerdictEvent>;
  claimedEvents: Array<FundsClaimedEvent>;
  judgeMissedVerdictEvents: Array<JudgeEvaluationTimedOutEvent>;
  operatorMissedFundraisingEvents: Array<FundRaisingTimedOutEvent>;
  updatesEvents: Array<MetadataUpdatedEvent>;
  announcementEvents?: Maybe<AnnouncementEvent>;
  events: Array<EoaEventRecord>;
};


export type EoaRecordpledgesArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeRecord_filter>;
};


export type EoaRecordcreatedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodCreatedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodCreatedEvent_filter>;
};


export type EoaRecordpledgedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEvent_filter>;
};


export type EoaRecordwithdrewEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeWithdrawnEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeWithdrawnEvent_filter>;
};


export type EoaRecordverdictEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<VerdictEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<VerdictEvent_filter>;
};


export type EoaRecordclaimedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FundsClaimedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FundsClaimedEvent_filter>;
};


export type EoaRecordjudgeMissedVerdictEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<JudgeEvaluationTimedOutEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<JudgeEvaluationTimedOutEvent_filter>;
};


export type EoaRecordoperatorMissedFundraisingEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FundRaisingTimedOutEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FundRaisingTimedOutEvent_filter>;
};


export type EoaRecordupdatesEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<MetadataUpdatedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<MetadataUpdatedEvent_filter>;
};


export type EoaRecordeventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<EoaEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<EoaEventRecord_filter>;
};

export type EoaRecord_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  createdAt?: InputMaybe<Scalars['BigInt']>;
  createdAt_not?: InputMaybe<Scalars['BigInt']>;
  createdAt_gt?: InputMaybe<Scalars['BigInt']>;
  createdAt_lt?: InputMaybe<Scalars['BigInt']>;
  createdAt_gte?: InputMaybe<Scalars['BigInt']>;
  createdAt_lte?: InputMaybe<Scalars['BigInt']>;
  createdAt_in?: InputMaybe<Array<Scalars['BigInt']>>;
  createdAt_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  updatedAt?: InputMaybe<Scalars['BigInt']>;
  updatedAt_not?: InputMaybe<Scalars['BigInt']>;
  updatedAt_gt?: InputMaybe<Scalars['BigInt']>;
  updatedAt_lt?: InputMaybe<Scalars['BigInt']>;
  updatedAt_gte?: InputMaybe<Scalars['BigInt']>;
  updatedAt_lte?: InputMaybe<Scalars['BigInt']>;
  updatedAt_in?: InputMaybe<Array<Scalars['BigInt']>>;
  updatedAt_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeCount?: InputMaybe<Scalars['Int']>;
  pledgeCount_not?: InputMaybe<Scalars['Int']>;
  pledgeCount_gt?: InputMaybe<Scalars['Int']>;
  pledgeCount_lt?: InputMaybe<Scalars['Int']>;
  pledgeCount_gte?: InputMaybe<Scalars['Int']>;
  pledgeCount_lte?: InputMaybe<Scalars['Int']>;
  pledgeCount_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgeCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrawCount?: InputMaybe<Scalars['Int']>;
  withdrawCount_not?: InputMaybe<Scalars['Int']>;
  withdrawCount_gt?: InputMaybe<Scalars['Int']>;
  withdrawCount_lt?: InputMaybe<Scalars['Int']>;
  withdrawCount_gte?: InputMaybe<Scalars['Int']>;
  withdrawCount_lte?: InputMaybe<Scalars['Int']>;
  withdrawCount_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrawCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgeBestowed?: InputMaybe<Scalars['BigInt']>;
  pledgeBestowed_not?: InputMaybe<Scalars['BigInt']>;
  pledgeBestowed_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeBestowed_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeBestowed_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeBestowed_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeBestowed_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeBestowed_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeWithdrew?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrew_not?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrew_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrew_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrew_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrew_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrew_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeWithdrew_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  claimedTotal?: InputMaybe<Scalars['BigInt']>;
  claimedTotal_not?: InputMaybe<Scalars['BigInt']>;
  claimedTotal_gt?: InputMaybe<Scalars['BigInt']>;
  claimedTotal_lt?: InputMaybe<Scalars['BigInt']>;
  claimedTotal_gte?: InputMaybe<Scalars['BigInt']>;
  claimedTotal_lte?: InputMaybe<Scalars['BigInt']>;
  claimedTotal_in?: InputMaybe<Array<Scalars['BigInt']>>;
  claimedTotal_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  createdCount?: InputMaybe<Scalars['Int']>;
  createdCount_not?: InputMaybe<Scalars['Int']>;
  createdCount_gt?: InputMaybe<Scalars['Int']>;
  createdCount_lt?: InputMaybe<Scalars['Int']>;
  createdCount_gte?: InputMaybe<Scalars['Int']>;
  createdCount_lte?: InputMaybe<Scalars['Int']>;
  createdCount_in?: InputMaybe<Array<Scalars['Int']>>;
  createdCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgedCount?: InputMaybe<Scalars['Int']>;
  pledgedCount_not?: InputMaybe<Scalars['Int']>;
  pledgedCount_gt?: InputMaybe<Scalars['Int']>;
  pledgedCount_lt?: InputMaybe<Scalars['Int']>;
  pledgedCount_gte?: InputMaybe<Scalars['Int']>;
  pledgedCount_lte?: InputMaybe<Scalars['Int']>;
  pledgedCount_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgedCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrewCount?: InputMaybe<Scalars['Int']>;
  withdrewCount_not?: InputMaybe<Scalars['Int']>;
  withdrewCount_gt?: InputMaybe<Scalars['Int']>;
  withdrewCount_lt?: InputMaybe<Scalars['Int']>;
  withdrewCount_gte?: InputMaybe<Scalars['Int']>;
  withdrewCount_lte?: InputMaybe<Scalars['Int']>;
  withdrewCount_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrewCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  verdictCount?: InputMaybe<Scalars['Int']>;
  verdictCount_not?: InputMaybe<Scalars['Int']>;
  verdictCount_gt?: InputMaybe<Scalars['Int']>;
  verdictCount_lt?: InputMaybe<Scalars['Int']>;
  verdictCount_gte?: InputMaybe<Scalars['Int']>;
  verdictCount_lte?: InputMaybe<Scalars['Int']>;
  verdictCount_in?: InputMaybe<Array<Scalars['Int']>>;
  verdictCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  claimedCount?: InputMaybe<Scalars['Int']>;
  claimedCount_not?: InputMaybe<Scalars['Int']>;
  claimedCount_gt?: InputMaybe<Scalars['Int']>;
  claimedCount_lt?: InputMaybe<Scalars['Int']>;
  claimedCount_gte?: InputMaybe<Scalars['Int']>;
  claimedCount_lte?: InputMaybe<Scalars['Int']>;
  claimedCount_in?: InputMaybe<Array<Scalars['Int']>>;
  claimedCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  judgeMissedVerdictCount?: InputMaybe<Scalars['Int']>;
  judgeMissedVerdictCount_not?: InputMaybe<Scalars['Int']>;
  judgeMissedVerdictCount_gt?: InputMaybe<Scalars['Int']>;
  judgeMissedVerdictCount_lt?: InputMaybe<Scalars['Int']>;
  judgeMissedVerdictCount_gte?: InputMaybe<Scalars['Int']>;
  judgeMissedVerdictCount_lte?: InputMaybe<Scalars['Int']>;
  judgeMissedVerdictCount_in?: InputMaybe<Array<Scalars['Int']>>;
  judgeMissedVerdictCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  operatorMissedFundraisingCount?: InputMaybe<Scalars['Int']>;
  operatorMissedFundraisingCount_not?: InputMaybe<Scalars['Int']>;
  operatorMissedFundraisingCount_gt?: InputMaybe<Scalars['Int']>;
  operatorMissedFundraisingCount_lt?: InputMaybe<Scalars['Int']>;
  operatorMissedFundraisingCount_gte?: InputMaybe<Scalars['Int']>;
  operatorMissedFundraisingCount_lte?: InputMaybe<Scalars['Int']>;
  operatorMissedFundraisingCount_in?: InputMaybe<Array<Scalars['Int']>>;
  operatorMissedFundraisingCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  updatesCount?: InputMaybe<Scalars['Int']>;
  updatesCount_not?: InputMaybe<Scalars['Int']>;
  updatesCount_gt?: InputMaybe<Scalars['Int']>;
  updatesCount_lt?: InputMaybe<Scalars['Int']>;
  updatesCount_gte?: InputMaybe<Scalars['Int']>;
  updatesCount_lte?: InputMaybe<Scalars['Int']>;
  updatesCount_in?: InputMaybe<Array<Scalars['Int']>>;
  updatesCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  announcementCount?: InputMaybe<Scalars['Int']>;
  announcementCount_not?: InputMaybe<Scalars['Int']>;
  announcementCount_gt?: InputMaybe<Scalars['Int']>;
  announcementCount_lt?: InputMaybe<Scalars['Int']>;
  announcementCount_gte?: InputMaybe<Scalars['Int']>;
  announcementCount_lte?: InputMaybe<Scalars['Int']>;
  announcementCount_in?: InputMaybe<Array<Scalars['Int']>>;
  announcementCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type EoaRecord_orderBy =
  | 'id'
  | 'createdAt'
  | 'updatedAt'
  | 'pledgeCount'
  | 'withdrawCount'
  | 'pledgeBestowed'
  | 'pledgeWithdrew'
  | 'claimedTotal'
  | 'createdCount'
  | 'pledgedCount'
  | 'withdrewCount'
  | 'verdictCount'
  | 'claimedCount'
  | 'judgeMissedVerdictCount'
  | 'operatorMissedFundraisingCount'
  | 'updatesCount'
  | 'announcementCount'
  | 'pledges'
  | 'createdEvents'
  | 'pledgedEvents'
  | 'withdrewEvents'
  | 'verdictEvents'
  | 'claimedEvents'
  | 'judgeMissedVerdictEvents'
  | 'operatorMissedFundraisingEvents'
  | 'updatesEvents'
  | 'announcementEvents'
  | 'events';

export type FactoryRecord = {
  id: Scalars['ID'];
  count: Scalars['BigInt'];
  commonGoods: Array<CommonGoodRecord>;
};


export type FactoryRecordcommonGoodsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodRecord_filter>;
};

export type FactoryRecord_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  count?: InputMaybe<Scalars['BigInt']>;
  count_not?: InputMaybe<Scalars['BigInt']>;
  count_gt?: InputMaybe<Scalars['BigInt']>;
  count_lt?: InputMaybe<Scalars['BigInt']>;
  count_gte?: InputMaybe<Scalars['BigInt']>;
  count_lte?: InputMaybe<Scalars['BigInt']>;
  count_in?: InputMaybe<Array<Scalars['BigInt']>>;
  count_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type FactoryRecord_orderBy =
  | 'id'
  | 'count'
  | 'commonGoods';

export type FundRaisingTimedOutEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  fundsRaised: Scalars['BigInt'];
  operator: EoaRecord;
};

export type FundRaisingTimedOutEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  fundsRaised?: InputMaybe<Scalars['BigInt']>;
  fundsRaised_not?: InputMaybe<Scalars['BigInt']>;
  fundsRaised_gt?: InputMaybe<Scalars['BigInt']>;
  fundsRaised_lt?: InputMaybe<Scalars['BigInt']>;
  fundsRaised_gte?: InputMaybe<Scalars['BigInt']>;
  fundsRaised_lte?: InputMaybe<Scalars['BigInt']>;
  fundsRaised_in?: InputMaybe<Array<Scalars['BigInt']>>;
  fundsRaised_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  operator?: InputMaybe<Scalars['String']>;
  operator_not?: InputMaybe<Scalars['String']>;
  operator_gt?: InputMaybe<Scalars['String']>;
  operator_lt?: InputMaybe<Scalars['String']>;
  operator_gte?: InputMaybe<Scalars['String']>;
  operator_lte?: InputMaybe<Scalars['String']>;
  operator_in?: InputMaybe<Array<Scalars['String']>>;
  operator_not_in?: InputMaybe<Array<Scalars['String']>>;
  operator_contains?: InputMaybe<Scalars['String']>;
  operator_contains_nocase?: InputMaybe<Scalars['String']>;
  operator_not_contains?: InputMaybe<Scalars['String']>;
  operator_not_contains_nocase?: InputMaybe<Scalars['String']>;
  operator_starts_with?: InputMaybe<Scalars['String']>;
  operator_starts_with_nocase?: InputMaybe<Scalars['String']>;
  operator_not_starts_with?: InputMaybe<Scalars['String']>;
  operator_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  operator_ends_with?: InputMaybe<Scalars['String']>;
  operator_ends_with_nocase?: InputMaybe<Scalars['String']>;
  operator_not_ends_with?: InputMaybe<Scalars['String']>;
  operator_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type FundRaisingTimedOutEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'fundsRaised'
  | 'operator';

export type FundsClaimedEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  by: EoaRecord;
  amount: Scalars['BigInt'];
};

export type FundsClaimedEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  amount?: InputMaybe<Scalars['BigInt']>;
  amount_not?: InputMaybe<Scalars['BigInt']>;
  amount_gt?: InputMaybe<Scalars['BigInt']>;
  amount_lt?: InputMaybe<Scalars['BigInt']>;
  amount_gte?: InputMaybe<Scalars['BigInt']>;
  amount_lte?: InputMaybe<Scalars['BigInt']>;
  amount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  amount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type FundsClaimedEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'by'
  | 'amount';

export type JudgeEvaluationTimedOutEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  judge: EoaRecord;
};

export type JudgeEvaluationTimedOutEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  judge?: InputMaybe<Scalars['String']>;
  judge_not?: InputMaybe<Scalars['String']>;
  judge_gt?: InputMaybe<Scalars['String']>;
  judge_lt?: InputMaybe<Scalars['String']>;
  judge_gte?: InputMaybe<Scalars['String']>;
  judge_lte?: InputMaybe<Scalars['String']>;
  judge_in?: InputMaybe<Array<Scalars['String']>>;
  judge_not_in?: InputMaybe<Array<Scalars['String']>>;
  judge_contains?: InputMaybe<Scalars['String']>;
  judge_contains_nocase?: InputMaybe<Scalars['String']>;
  judge_not_contains?: InputMaybe<Scalars['String']>;
  judge_not_contains_nocase?: InputMaybe<Scalars['String']>;
  judge_starts_with?: InputMaybe<Scalars['String']>;
  judge_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judge_not_starts_with?: InputMaybe<Scalars['String']>;
  judge_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judge_ends_with?: InputMaybe<Scalars['String']>;
  judge_ends_with_nocase?: InputMaybe<Scalars['String']>;
  judge_not_ends_with?: InputMaybe<Scalars['String']>;
  judge_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type JudgeEvaluationTimedOutEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'judge';

export type MetadataUpdatedEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  CID: Scalars['Bytes'];
  contents: Scalars['String'];
  by: EoaRecord;
};

export type MetadataUpdatedEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  CID?: InputMaybe<Scalars['Bytes']>;
  CID_not?: InputMaybe<Scalars['Bytes']>;
  CID_in?: InputMaybe<Array<Scalars['Bytes']>>;
  CID_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  CID_contains?: InputMaybe<Scalars['Bytes']>;
  CID_not_contains?: InputMaybe<Scalars['Bytes']>;
  contents?: InputMaybe<Scalars['String']>;
  contents_not?: InputMaybe<Scalars['String']>;
  contents_gt?: InputMaybe<Scalars['String']>;
  contents_lt?: InputMaybe<Scalars['String']>;
  contents_gte?: InputMaybe<Scalars['String']>;
  contents_lte?: InputMaybe<Scalars['String']>;
  contents_in?: InputMaybe<Array<Scalars['String']>>;
  contents_not_in?: InputMaybe<Array<Scalars['String']>>;
  contents_contains?: InputMaybe<Scalars['String']>;
  contents_contains_nocase?: InputMaybe<Scalars['String']>;
  contents_not_contains?: InputMaybe<Scalars['String']>;
  contents_not_contains_nocase?: InputMaybe<Scalars['String']>;
  contents_starts_with?: InputMaybe<Scalars['String']>;
  contents_starts_with_nocase?: InputMaybe<Scalars['String']>;
  contents_not_starts_with?: InputMaybe<Scalars['String']>;
  contents_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  contents_ends_with?: InputMaybe<Scalars['String']>;
  contents_ends_with_nocase?: InputMaybe<Scalars['String']>;
  contents_not_ends_with?: InputMaybe<Scalars['String']>;
  contents_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type MetadataUpdatedEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'CID'
  | 'contents'
  | 'by';

/** Defines the order direction, either ascending or descending */
export type OrderDirection =
  | 'asc'
  | 'desc';

export type PledgeEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  pledge: PledgeRecord;
  comment?: Maybe<Scalars['String']>;
  amount: Scalars['BigInt'];
  by: EoaRecord;
  pledgeBalance: Scalars['BigInt'];
  pledgeRaised: Scalars['BigInt'];
  pledgeWithdrawnAmount: Scalars['BigInt'];
  pledgePledges: Scalars['Int'];
  pledgeWithdrawCount: Scalars['Int'];
  commonGoodRaised: Scalars['BigInt'];
  commonGoodBalance: Scalars['BigInt'];
  commonGoodWithdrawnAmount: Scalars['BigInt'];
  commonGoodPledgerCount: Scalars['Int'];
};

export type PledgeEventRecord = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  pledge: PledgeRecord;
  timestamp: Scalars['BigInt'];
  pledged?: Maybe<PledgeEvent>;
  withdrew?: Maybe<PledgeWithdrawnEvent>;
};

export type PledgeEventRecord_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  pledge?: InputMaybe<Scalars['String']>;
  pledge_not?: InputMaybe<Scalars['String']>;
  pledge_gt?: InputMaybe<Scalars['String']>;
  pledge_lt?: InputMaybe<Scalars['String']>;
  pledge_gte?: InputMaybe<Scalars['String']>;
  pledge_lte?: InputMaybe<Scalars['String']>;
  pledge_in?: InputMaybe<Array<Scalars['String']>>;
  pledge_not_in?: InputMaybe<Array<Scalars['String']>>;
  pledge_contains?: InputMaybe<Scalars['String']>;
  pledge_contains_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_contains?: InputMaybe<Scalars['String']>;
  pledge_not_contains_nocase?: InputMaybe<Scalars['String']>;
  pledge_starts_with?: InputMaybe<Scalars['String']>;
  pledge_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_starts_with?: InputMaybe<Scalars['String']>;
  pledge_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_ends_with?: InputMaybe<Scalars['String']>;
  pledge_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_ends_with?: InputMaybe<Scalars['String']>;
  pledge_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledged?: InputMaybe<Scalars['String']>;
  pledged_not?: InputMaybe<Scalars['String']>;
  pledged_gt?: InputMaybe<Scalars['String']>;
  pledged_lt?: InputMaybe<Scalars['String']>;
  pledged_gte?: InputMaybe<Scalars['String']>;
  pledged_lte?: InputMaybe<Scalars['String']>;
  pledged_in?: InputMaybe<Array<Scalars['String']>>;
  pledged_not_in?: InputMaybe<Array<Scalars['String']>>;
  pledged_contains?: InputMaybe<Scalars['String']>;
  pledged_contains_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_contains?: InputMaybe<Scalars['String']>;
  pledged_not_contains_nocase?: InputMaybe<Scalars['String']>;
  pledged_starts_with?: InputMaybe<Scalars['String']>;
  pledged_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_starts_with?: InputMaybe<Scalars['String']>;
  pledged_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_ends_with?: InputMaybe<Scalars['String']>;
  pledged_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_ends_with?: InputMaybe<Scalars['String']>;
  pledged_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew?: InputMaybe<Scalars['String']>;
  withdrew_not?: InputMaybe<Scalars['String']>;
  withdrew_gt?: InputMaybe<Scalars['String']>;
  withdrew_lt?: InputMaybe<Scalars['String']>;
  withdrew_gte?: InputMaybe<Scalars['String']>;
  withdrew_lte?: InputMaybe<Scalars['String']>;
  withdrew_in?: InputMaybe<Array<Scalars['String']>>;
  withdrew_not_in?: InputMaybe<Array<Scalars['String']>>;
  withdrew_contains?: InputMaybe<Scalars['String']>;
  withdrew_contains_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_contains?: InputMaybe<Scalars['String']>;
  withdrew_not_contains_nocase?: InputMaybe<Scalars['String']>;
  withdrew_starts_with?: InputMaybe<Scalars['String']>;
  withdrew_starts_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_starts_with?: InputMaybe<Scalars['String']>;
  withdrew_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_ends_with?: InputMaybe<Scalars['String']>;
  withdrew_ends_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_ends_with?: InputMaybe<Scalars['String']>;
  withdrew_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type PledgeEventRecord_orderBy =
  | 'id'
  | 'txHash'
  | 'pledge'
  | 'timestamp'
  | 'pledged'
  | 'withdrew';

export type PledgeEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledge?: InputMaybe<Scalars['String']>;
  pledge_not?: InputMaybe<Scalars['String']>;
  pledge_gt?: InputMaybe<Scalars['String']>;
  pledge_lt?: InputMaybe<Scalars['String']>;
  pledge_gte?: InputMaybe<Scalars['String']>;
  pledge_lte?: InputMaybe<Scalars['String']>;
  pledge_in?: InputMaybe<Array<Scalars['String']>>;
  pledge_not_in?: InputMaybe<Array<Scalars['String']>>;
  pledge_contains?: InputMaybe<Scalars['String']>;
  pledge_contains_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_contains?: InputMaybe<Scalars['String']>;
  pledge_not_contains_nocase?: InputMaybe<Scalars['String']>;
  pledge_starts_with?: InputMaybe<Scalars['String']>;
  pledge_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_starts_with?: InputMaybe<Scalars['String']>;
  pledge_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_ends_with?: InputMaybe<Scalars['String']>;
  pledge_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_ends_with?: InputMaybe<Scalars['String']>;
  pledge_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  comment?: InputMaybe<Scalars['String']>;
  comment_not?: InputMaybe<Scalars['String']>;
  comment_gt?: InputMaybe<Scalars['String']>;
  comment_lt?: InputMaybe<Scalars['String']>;
  comment_gte?: InputMaybe<Scalars['String']>;
  comment_lte?: InputMaybe<Scalars['String']>;
  comment_in?: InputMaybe<Array<Scalars['String']>>;
  comment_not_in?: InputMaybe<Array<Scalars['String']>>;
  comment_contains?: InputMaybe<Scalars['String']>;
  comment_contains_nocase?: InputMaybe<Scalars['String']>;
  comment_not_contains?: InputMaybe<Scalars['String']>;
  comment_not_contains_nocase?: InputMaybe<Scalars['String']>;
  comment_starts_with?: InputMaybe<Scalars['String']>;
  comment_starts_with_nocase?: InputMaybe<Scalars['String']>;
  comment_not_starts_with?: InputMaybe<Scalars['String']>;
  comment_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  comment_ends_with?: InputMaybe<Scalars['String']>;
  comment_ends_with_nocase?: InputMaybe<Scalars['String']>;
  comment_not_ends_with?: InputMaybe<Scalars['String']>;
  comment_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  amount?: InputMaybe<Scalars['BigInt']>;
  amount_not?: InputMaybe<Scalars['BigInt']>;
  amount_gt?: InputMaybe<Scalars['BigInt']>;
  amount_lt?: InputMaybe<Scalars['BigInt']>;
  amount_gte?: InputMaybe<Scalars['BigInt']>;
  amount_lte?: InputMaybe<Scalars['BigInt']>;
  amount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  amount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledgeBalance?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_not?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeBalance_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeRaised?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_not?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeRaised_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeWithdrawnAmount?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_not?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeWithdrawnAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgePledges?: InputMaybe<Scalars['Int']>;
  pledgePledges_not?: InputMaybe<Scalars['Int']>;
  pledgePledges_gt?: InputMaybe<Scalars['Int']>;
  pledgePledges_lt?: InputMaybe<Scalars['Int']>;
  pledgePledges_gte?: InputMaybe<Scalars['Int']>;
  pledgePledges_lte?: InputMaybe<Scalars['Int']>;
  pledgePledges_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgePledges_not_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgeWithdrawCount?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_not?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_gt?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_lt?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_gte?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_lte?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgeWithdrawCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  commonGoodRaised?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_not?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_gt?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_lt?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_gte?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_lte?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodRaised_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodBalance?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_not?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_gt?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_lt?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_gte?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_lte?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodBalance_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodWithdrawnAmount?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_not?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_gt?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_lt?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_gte?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_lte?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodWithdrawnAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodPledgerCount?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_not?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_gt?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_lt?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_gte?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_lte?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_in?: InputMaybe<Array<Scalars['Int']>>;
  commonGoodPledgerCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type PledgeEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'pledge'
  | 'comment'
  | 'amount'
  | 'by'
  | 'pledgeBalance'
  | 'pledgeRaised'
  | 'pledgeWithdrawnAmount'
  | 'pledgePledges'
  | 'pledgeWithdrawCount'
  | 'commonGoodRaised'
  | 'commonGoodBalance'
  | 'commonGoodWithdrawnAmount'
  | 'commonGoodPledgerCount';

export type PledgeRecord = {
  id: Scalars['ID'];
  by: EoaRecord;
  commonGood: CommonGoodRecord;
  balance: Scalars['BigInt'];
  raised: Scalars['BigInt'];
  withdrawnAmount: Scalars['BigInt'];
  pledges: Scalars['Int'];
  withdrawCount: Scalars['Int'];
  withdrawn: Scalars['Boolean'];
  pledgeEvents: Array<PledgeEvent>;
  withdrawEvent: Array<PledgeWithdrawnEvent>;
  events: Array<PledgeEventRecord>;
};


export type PledgeRecordpledgeEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEvent_filter>;
};


export type PledgeRecordwithdrawEventArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeWithdrawnEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeWithdrawnEvent_filter>;
};


export type PledgeRecordeventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEventRecord_filter>;
};

export type PledgeRecord_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  balance?: InputMaybe<Scalars['BigInt']>;
  balance_not?: InputMaybe<Scalars['BigInt']>;
  balance_gt?: InputMaybe<Scalars['BigInt']>;
  balance_lt?: InputMaybe<Scalars['BigInt']>;
  balance_gte?: InputMaybe<Scalars['BigInt']>;
  balance_lte?: InputMaybe<Scalars['BigInt']>;
  balance_in?: InputMaybe<Array<Scalars['BigInt']>>;
  balance_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  raised?: InputMaybe<Scalars['BigInt']>;
  raised_not?: InputMaybe<Scalars['BigInt']>;
  raised_gt?: InputMaybe<Scalars['BigInt']>;
  raised_lt?: InputMaybe<Scalars['BigInt']>;
  raised_gte?: InputMaybe<Scalars['BigInt']>;
  raised_lte?: InputMaybe<Scalars['BigInt']>;
  raised_in?: InputMaybe<Array<Scalars['BigInt']>>;
  raised_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  withdrawnAmount?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_not?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_gt?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_lt?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_gte?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_lte?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  withdrawnAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledges?: InputMaybe<Scalars['Int']>;
  pledges_not?: InputMaybe<Scalars['Int']>;
  pledges_gt?: InputMaybe<Scalars['Int']>;
  pledges_lt?: InputMaybe<Scalars['Int']>;
  pledges_gte?: InputMaybe<Scalars['Int']>;
  pledges_lte?: InputMaybe<Scalars['Int']>;
  pledges_in?: InputMaybe<Array<Scalars['Int']>>;
  pledges_not_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrawCount?: InputMaybe<Scalars['Int']>;
  withdrawCount_not?: InputMaybe<Scalars['Int']>;
  withdrawCount_gt?: InputMaybe<Scalars['Int']>;
  withdrawCount_lt?: InputMaybe<Scalars['Int']>;
  withdrawCount_gte?: InputMaybe<Scalars['Int']>;
  withdrawCount_lte?: InputMaybe<Scalars['Int']>;
  withdrawCount_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrawCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrawn?: InputMaybe<Scalars['Boolean']>;
  withdrawn_not?: InputMaybe<Scalars['Boolean']>;
  withdrawn_in?: InputMaybe<Array<Scalars['Boolean']>>;
  withdrawn_not_in?: InputMaybe<Array<Scalars['Boolean']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type PledgeRecord_orderBy =
  | 'id'
  | 'by'
  | 'commonGood'
  | 'balance'
  | 'raised'
  | 'withdrawnAmount'
  | 'pledges'
  | 'withdrawCount'
  | 'withdrawn'
  | 'pledgeEvents'
  | 'withdrawEvent'
  | 'events';

export type PledgeWithdrawnEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  pledge: PledgeRecord;
  comment?: Maybe<Scalars['String']>;
  amountWithdrawn: Scalars['BigInt'];
  by: EoaRecord;
  pledgeBalance: Scalars['BigInt'];
  pledgeRaised: Scalars['BigInt'];
  pledgeWithdrawnAmount: Scalars['BigInt'];
  pledgePledges: Scalars['Int'];
  pledgeWithdrawCount: Scalars['Int'];
  commonGoodRaised: Scalars['BigInt'];
  commonGoodBalance: Scalars['BigInt'];
  commonGoodWithdrawnAmount: Scalars['BigInt'];
  commonGoodPledgerCount: Scalars['Int'];
};

export type PledgeWithdrawnEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledge?: InputMaybe<Scalars['String']>;
  pledge_not?: InputMaybe<Scalars['String']>;
  pledge_gt?: InputMaybe<Scalars['String']>;
  pledge_lt?: InputMaybe<Scalars['String']>;
  pledge_gte?: InputMaybe<Scalars['String']>;
  pledge_lte?: InputMaybe<Scalars['String']>;
  pledge_in?: InputMaybe<Array<Scalars['String']>>;
  pledge_not_in?: InputMaybe<Array<Scalars['String']>>;
  pledge_contains?: InputMaybe<Scalars['String']>;
  pledge_contains_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_contains?: InputMaybe<Scalars['String']>;
  pledge_not_contains_nocase?: InputMaybe<Scalars['String']>;
  pledge_starts_with?: InputMaybe<Scalars['String']>;
  pledge_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_starts_with?: InputMaybe<Scalars['String']>;
  pledge_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_ends_with?: InputMaybe<Scalars['String']>;
  pledge_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_ends_with?: InputMaybe<Scalars['String']>;
  pledge_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  comment?: InputMaybe<Scalars['String']>;
  comment_not?: InputMaybe<Scalars['String']>;
  comment_gt?: InputMaybe<Scalars['String']>;
  comment_lt?: InputMaybe<Scalars['String']>;
  comment_gte?: InputMaybe<Scalars['String']>;
  comment_lte?: InputMaybe<Scalars['String']>;
  comment_in?: InputMaybe<Array<Scalars['String']>>;
  comment_not_in?: InputMaybe<Array<Scalars['String']>>;
  comment_contains?: InputMaybe<Scalars['String']>;
  comment_contains_nocase?: InputMaybe<Scalars['String']>;
  comment_not_contains?: InputMaybe<Scalars['String']>;
  comment_not_contains_nocase?: InputMaybe<Scalars['String']>;
  comment_starts_with?: InputMaybe<Scalars['String']>;
  comment_starts_with_nocase?: InputMaybe<Scalars['String']>;
  comment_not_starts_with?: InputMaybe<Scalars['String']>;
  comment_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  comment_ends_with?: InputMaybe<Scalars['String']>;
  comment_ends_with_nocase?: InputMaybe<Scalars['String']>;
  comment_not_ends_with?: InputMaybe<Scalars['String']>;
  comment_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  amountWithdrawn?: InputMaybe<Scalars['BigInt']>;
  amountWithdrawn_not?: InputMaybe<Scalars['BigInt']>;
  amountWithdrawn_gt?: InputMaybe<Scalars['BigInt']>;
  amountWithdrawn_lt?: InputMaybe<Scalars['BigInt']>;
  amountWithdrawn_gte?: InputMaybe<Scalars['BigInt']>;
  amountWithdrawn_lte?: InputMaybe<Scalars['BigInt']>;
  amountWithdrawn_in?: InputMaybe<Array<Scalars['BigInt']>>;
  amountWithdrawn_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledgeBalance?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_not?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeBalance_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeRaised?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_not?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeRaised_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeWithdrawnAmount?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_not?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeWithdrawnAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgePledges?: InputMaybe<Scalars['Int']>;
  pledgePledges_not?: InputMaybe<Scalars['Int']>;
  pledgePledges_gt?: InputMaybe<Scalars['Int']>;
  pledgePledges_lt?: InputMaybe<Scalars['Int']>;
  pledgePledges_gte?: InputMaybe<Scalars['Int']>;
  pledgePledges_lte?: InputMaybe<Scalars['Int']>;
  pledgePledges_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgePledges_not_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgeWithdrawCount?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_not?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_gt?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_lt?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_gte?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_lte?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgeWithdrawCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  commonGoodRaised?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_not?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_gt?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_lt?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_gte?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_lte?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodRaised_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodBalance?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_not?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_gt?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_lt?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_gte?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_lte?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodBalance_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodWithdrawnAmount?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_not?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_gt?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_lt?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_gte?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_lte?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodWithdrawnAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodPledgerCount?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_not?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_gt?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_lt?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_gte?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_lte?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_in?: InputMaybe<Array<Scalars['Int']>>;
  commonGoodPledgerCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type PledgeWithdrawnEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'pledge'
  | 'comment'
  | 'amountWithdrawn'
  | 'by'
  | 'pledgeBalance'
  | 'pledgeRaised'
  | 'pledgeWithdrawnAmount'
  | 'pledgePledges'
  | 'pledgeWithdrawCount'
  | 'commonGoodRaised'
  | 'commonGoodBalance'
  | 'commonGoodWithdrawnAmount'
  | 'commonGoodPledgerCount';

export type Query = {
  factoryRecord?: Maybe<FactoryRecord>;
  factoryRecords: Array<FactoryRecord>;
  commonGoodCreatedEvent?: Maybe<CommonGoodCreatedEvent>;
  commonGoodCreatedEvents: Array<CommonGoodCreatedEvent>;
  pledgeEvent?: Maybe<PledgeEvent>;
  pledgeEvents: Array<PledgeEvent>;
  pledgeWithdrawnEvent?: Maybe<PledgeWithdrawnEvent>;
  pledgeWithdrawnEvents: Array<PledgeWithdrawnEvent>;
  metadataUpdatedEvent?: Maybe<MetadataUpdatedEvent>;
  metadataUpdatedEvents: Array<MetadataUpdatedEvent>;
  announcementEvent?: Maybe<AnnouncementEvent>;
  announcementEvents: Array<AnnouncementEvent>;
  verdictEvent?: Maybe<VerdictEvent>;
  verdictEvents: Array<VerdictEvent>;
  fundRaisingTimedOutEvent?: Maybe<FundRaisingTimedOutEvent>;
  fundRaisingTimedOutEvents: Array<FundRaisingTimedOutEvent>;
  judgeEvaluationTimedOutEvent?: Maybe<JudgeEvaluationTimedOutEvent>;
  judgeEvaluationTimedOutEvents: Array<JudgeEvaluationTimedOutEvent>;
  fundsClaimedEvent?: Maybe<FundsClaimedEvent>;
  fundsClaimedEvents: Array<FundsClaimedEvent>;
  commonGoodEventRecord?: Maybe<CommonGoodEventRecord>;
  commonGoodEventRecords: Array<CommonGoodEventRecord>;
  commonGoodRecord?: Maybe<CommonGoodRecord>;
  commonGoodRecords: Array<CommonGoodRecord>;
  pledgeEventRecord?: Maybe<PledgeEventRecord>;
  pledgeEventRecords: Array<PledgeEventRecord>;
  pledgeRecord?: Maybe<PledgeRecord>;
  pledgeRecords: Array<PledgeRecord>;
  eoaEventRecord?: Maybe<EoaEventRecord>;
  eoaEventRecords: Array<EoaEventRecord>;
  eoaRecord?: Maybe<EoaRecord>;
  eoaRecords: Array<EoaRecord>;
  /** Access to subgraph metadata */
  _meta?: Maybe<_Meta_>;
};


export type QueryfactoryRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryfactoryRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FactoryRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FactoryRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerycommonGoodCreatedEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerycommonGoodCreatedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodCreatedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodCreatedEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeWithdrawnEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeWithdrawnEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeWithdrawnEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeWithdrawnEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerymetadataUpdatedEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerymetadataUpdatedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<MetadataUpdatedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<MetadataUpdatedEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryannouncementEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryannouncementEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<AnnouncementEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<AnnouncementEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryverdictEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryverdictEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<VerdictEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<VerdictEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryfundRaisingTimedOutEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryfundRaisingTimedOutEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FundRaisingTimedOutEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FundRaisingTimedOutEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryjudgeEvaluationTimedOutEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryjudgeEvaluationTimedOutEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<JudgeEvaluationTimedOutEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<JudgeEvaluationTimedOutEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryfundsClaimedEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryfundsClaimedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FundsClaimedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FundsClaimedEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerycommonGoodEventRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerycommonGoodEventRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodEventRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerycommonGoodRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerycommonGoodRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeEventRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeEventRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEventRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryeoaEventRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryeoaEventRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<EoaEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<EoaEventRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryeoaRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryeoaRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<EoaRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<EoaRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type Query_metaArgs = {
  block?: InputMaybe<Block_height>;
};

export type Subscription = {
  factoryRecord?: Maybe<FactoryRecord>;
  factoryRecords: Array<FactoryRecord>;
  commonGoodCreatedEvent?: Maybe<CommonGoodCreatedEvent>;
  commonGoodCreatedEvents: Array<CommonGoodCreatedEvent>;
  pledgeEvent?: Maybe<PledgeEvent>;
  pledgeEvents: Array<PledgeEvent>;
  pledgeWithdrawnEvent?: Maybe<PledgeWithdrawnEvent>;
  pledgeWithdrawnEvents: Array<PledgeWithdrawnEvent>;
  metadataUpdatedEvent?: Maybe<MetadataUpdatedEvent>;
  metadataUpdatedEvents: Array<MetadataUpdatedEvent>;
  announcementEvent?: Maybe<AnnouncementEvent>;
  announcementEvents: Array<AnnouncementEvent>;
  verdictEvent?: Maybe<VerdictEvent>;
  verdictEvents: Array<VerdictEvent>;
  fundRaisingTimedOutEvent?: Maybe<FundRaisingTimedOutEvent>;
  fundRaisingTimedOutEvents: Array<FundRaisingTimedOutEvent>;
  judgeEvaluationTimedOutEvent?: Maybe<JudgeEvaluationTimedOutEvent>;
  judgeEvaluationTimedOutEvents: Array<JudgeEvaluationTimedOutEvent>;
  fundsClaimedEvent?: Maybe<FundsClaimedEvent>;
  fundsClaimedEvents: Array<FundsClaimedEvent>;
  commonGoodEventRecord?: Maybe<CommonGoodEventRecord>;
  commonGoodEventRecords: Array<CommonGoodEventRecord>;
  commonGoodRecord?: Maybe<CommonGoodRecord>;
  commonGoodRecords: Array<CommonGoodRecord>;
  pledgeEventRecord?: Maybe<PledgeEventRecord>;
  pledgeEventRecords: Array<PledgeEventRecord>;
  pledgeRecord?: Maybe<PledgeRecord>;
  pledgeRecords: Array<PledgeRecord>;
  eoaEventRecord?: Maybe<EoaEventRecord>;
  eoaEventRecords: Array<EoaEventRecord>;
  eoaRecord?: Maybe<EoaRecord>;
  eoaRecords: Array<EoaRecord>;
  /** Access to subgraph metadata */
  _meta?: Maybe<_Meta_>;
};


export type SubscriptionfactoryRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionfactoryRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FactoryRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FactoryRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioncommonGoodCreatedEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioncommonGoodCreatedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodCreatedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodCreatedEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeWithdrawnEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeWithdrawnEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeWithdrawnEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeWithdrawnEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionmetadataUpdatedEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionmetadataUpdatedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<MetadataUpdatedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<MetadataUpdatedEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionannouncementEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionannouncementEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<AnnouncementEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<AnnouncementEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionverdictEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionverdictEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<VerdictEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<VerdictEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionfundRaisingTimedOutEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionfundRaisingTimedOutEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FundRaisingTimedOutEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FundRaisingTimedOutEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionjudgeEvaluationTimedOutEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionjudgeEvaluationTimedOutEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<JudgeEvaluationTimedOutEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<JudgeEvaluationTimedOutEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionfundsClaimedEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionfundsClaimedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FundsClaimedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FundsClaimedEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioncommonGoodEventRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioncommonGoodEventRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodEventRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioncommonGoodRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioncommonGoodRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeEventRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeEventRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEventRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioneoaEventRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioneoaEventRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<EoaEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<EoaEventRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioneoaRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioneoaRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<EoaRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<EoaRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type Subscription_metaArgs = {
  block?: InputMaybe<Block_height>;
};

export type VerdictEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  winner: EoaRecord;
  comment?: Maybe<Scalars['String']>;
  raised: Scalars['BigInt'];
  by: EoaRecord;
  success?: Maybe<Scalars['Boolean']>;
};

export type VerdictEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  winner?: InputMaybe<Scalars['String']>;
  winner_not?: InputMaybe<Scalars['String']>;
  winner_gt?: InputMaybe<Scalars['String']>;
  winner_lt?: InputMaybe<Scalars['String']>;
  winner_gte?: InputMaybe<Scalars['String']>;
  winner_lte?: InputMaybe<Scalars['String']>;
  winner_in?: InputMaybe<Array<Scalars['String']>>;
  winner_not_in?: InputMaybe<Array<Scalars['String']>>;
  winner_contains?: InputMaybe<Scalars['String']>;
  winner_contains_nocase?: InputMaybe<Scalars['String']>;
  winner_not_contains?: InputMaybe<Scalars['String']>;
  winner_not_contains_nocase?: InputMaybe<Scalars['String']>;
  winner_starts_with?: InputMaybe<Scalars['String']>;
  winner_starts_with_nocase?: InputMaybe<Scalars['String']>;
  winner_not_starts_with?: InputMaybe<Scalars['String']>;
  winner_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  winner_ends_with?: InputMaybe<Scalars['String']>;
  winner_ends_with_nocase?: InputMaybe<Scalars['String']>;
  winner_not_ends_with?: InputMaybe<Scalars['String']>;
  winner_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  comment?: InputMaybe<Scalars['String']>;
  comment_not?: InputMaybe<Scalars['String']>;
  comment_gt?: InputMaybe<Scalars['String']>;
  comment_lt?: InputMaybe<Scalars['String']>;
  comment_gte?: InputMaybe<Scalars['String']>;
  comment_lte?: InputMaybe<Scalars['String']>;
  comment_in?: InputMaybe<Array<Scalars['String']>>;
  comment_not_in?: InputMaybe<Array<Scalars['String']>>;
  comment_contains?: InputMaybe<Scalars['String']>;
  comment_contains_nocase?: InputMaybe<Scalars['String']>;
  comment_not_contains?: InputMaybe<Scalars['String']>;
  comment_not_contains_nocase?: InputMaybe<Scalars['String']>;
  comment_starts_with?: InputMaybe<Scalars['String']>;
  comment_starts_with_nocase?: InputMaybe<Scalars['String']>;
  comment_not_starts_with?: InputMaybe<Scalars['String']>;
  comment_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  comment_ends_with?: InputMaybe<Scalars['String']>;
  comment_ends_with_nocase?: InputMaybe<Scalars['String']>;
  comment_not_ends_with?: InputMaybe<Scalars['String']>;
  comment_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  raised?: InputMaybe<Scalars['BigInt']>;
  raised_not?: InputMaybe<Scalars['BigInt']>;
  raised_gt?: InputMaybe<Scalars['BigInt']>;
  raised_lt?: InputMaybe<Scalars['BigInt']>;
  raised_gte?: InputMaybe<Scalars['BigInt']>;
  raised_lte?: InputMaybe<Scalars['BigInt']>;
  raised_in?: InputMaybe<Array<Scalars['BigInt']>>;
  raised_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  success?: InputMaybe<Scalars['Boolean']>;
  success_not?: InputMaybe<Scalars['Boolean']>;
  success_in?: InputMaybe<Array<Scalars['Boolean']>>;
  success_not_in?: InputMaybe<Array<Scalars['Boolean']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type VerdictEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'winner'
  | 'comment'
  | 'raised'
  | 'by'
  | 'success';

export type _Block_ = {
  /** The hash of the block */
  hash?: Maybe<Scalars['Bytes']>;
  /** The block number */
  number: Scalars['Int'];
};

/** The type for the top-level _meta field */
export type _Meta_ = {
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

export type _SubgraphErrorPolicy_ =
  /** Data will be returned even if the subgraph has indexing errors */
  | 'allow'
  /** If the subgraph has indexing errors, data will be omitted. The default. */
  | 'deny';

export type WithIndex<TObject> = TObject & Record<string, any>;
export type ResolversObject<TObject> = WithIndex<TObject>;

export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = {}, TContext = {}, TArgs = {}> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = {}, TContext = {}, TArgs = {}> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = {}, TContext = {}> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = {}, TContext = {}> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = {}, TParent = {}, TContext = {}, TArgs = {}> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  AnnouncementEvent: ResolverTypeWrapper<AnnouncementEvent>;
  ID: ResolverTypeWrapper<Scalars['ID']>;
  String: ResolverTypeWrapper<Scalars['String']>;
  AnnouncementEvent_filter: AnnouncementEvent_filter;
  AnnouncementEvent_orderBy: AnnouncementEvent_orderBy;
  BigDecimal: ResolverTypeWrapper<Scalars['BigDecimal']>;
  BigInt: ResolverTypeWrapper<Scalars['BigInt']>;
  BlockChangedFilter: BlockChangedFilter;
  Int: ResolverTypeWrapper<Scalars['Int']>;
  Block_height: Block_height;
  Bytes: ResolverTypeWrapper<Scalars['Bytes']>;
  CommonGoodCreatedEvent: ResolverTypeWrapper<CommonGoodCreatedEvent>;
  CommonGoodCreatedEvent_filter: CommonGoodCreatedEvent_filter;
  CommonGoodCreatedEvent_orderBy: CommonGoodCreatedEvent_orderBy;
  CommonGoodEventRecord: ResolverTypeWrapper<CommonGoodEventRecord>;
  CommonGoodEventRecord_filter: CommonGoodEventRecord_filter;
  CommonGoodEventRecord_orderBy: CommonGoodEventRecord_orderBy;
  CommonGoodRecord: ResolverTypeWrapper<CommonGoodRecord>;
  CommonGoodRecordState: CommonGoodRecordState;
  CommonGoodRecord_filter: CommonGoodRecord_filter;
  CommonGoodRecord_orderBy: CommonGoodRecord_orderBy;
  EoaEventRecord: ResolverTypeWrapper<EoaEventRecord>;
  EoaEventRecord_filter: EoaEventRecord_filter;
  EoaEventRecord_orderBy: EoaEventRecord_orderBy;
  EoaRecord: ResolverTypeWrapper<EoaRecord>;
  EoaRecord_filter: EoaRecord_filter;
  EoaRecord_orderBy: EoaRecord_orderBy;
  FactoryRecord: ResolverTypeWrapper<FactoryRecord>;
  FactoryRecord_filter: FactoryRecord_filter;
  FactoryRecord_orderBy: FactoryRecord_orderBy;
  FundRaisingTimedOutEvent: ResolverTypeWrapper<FundRaisingTimedOutEvent>;
  FundRaisingTimedOutEvent_filter: FundRaisingTimedOutEvent_filter;
  FundRaisingTimedOutEvent_orderBy: FundRaisingTimedOutEvent_orderBy;
  FundsClaimedEvent: ResolverTypeWrapper<FundsClaimedEvent>;
  FundsClaimedEvent_filter: FundsClaimedEvent_filter;
  FundsClaimedEvent_orderBy: FundsClaimedEvent_orderBy;
  JudgeEvaluationTimedOutEvent: ResolverTypeWrapper<JudgeEvaluationTimedOutEvent>;
  JudgeEvaluationTimedOutEvent_filter: JudgeEvaluationTimedOutEvent_filter;
  JudgeEvaluationTimedOutEvent_orderBy: JudgeEvaluationTimedOutEvent_orderBy;
  MetadataUpdatedEvent: ResolverTypeWrapper<MetadataUpdatedEvent>;
  MetadataUpdatedEvent_filter: MetadataUpdatedEvent_filter;
  MetadataUpdatedEvent_orderBy: MetadataUpdatedEvent_orderBy;
  OrderDirection: OrderDirection;
  PledgeEvent: ResolverTypeWrapper<PledgeEvent>;
  PledgeEventRecord: ResolverTypeWrapper<PledgeEventRecord>;
  PledgeEventRecord_filter: PledgeEventRecord_filter;
  PledgeEventRecord_orderBy: PledgeEventRecord_orderBy;
  PledgeEvent_filter: PledgeEvent_filter;
  PledgeEvent_orderBy: PledgeEvent_orderBy;
  PledgeRecord: ResolverTypeWrapper<PledgeRecord>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']>;
  PledgeRecord_filter: PledgeRecord_filter;
  PledgeRecord_orderBy: PledgeRecord_orderBy;
  PledgeWithdrawnEvent: ResolverTypeWrapper<PledgeWithdrawnEvent>;
  PledgeWithdrawnEvent_filter: PledgeWithdrawnEvent_filter;
  PledgeWithdrawnEvent_orderBy: PledgeWithdrawnEvent_orderBy;
  Query: ResolverTypeWrapper<{}>;
  Subscription: ResolverTypeWrapper<{}>;
  VerdictEvent: ResolverTypeWrapper<VerdictEvent>;
  VerdictEvent_filter: VerdictEvent_filter;
  VerdictEvent_orderBy: VerdictEvent_orderBy;
  _Block_: ResolverTypeWrapper<_Block_>;
  _Meta_: ResolverTypeWrapper<_Meta_>;
  _SubgraphErrorPolicy_: _SubgraphErrorPolicy_;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  AnnouncementEvent: AnnouncementEvent;
  ID: Scalars['ID'];
  String: Scalars['String'];
  AnnouncementEvent_filter: AnnouncementEvent_filter;
  BigDecimal: Scalars['BigDecimal'];
  BigInt: Scalars['BigInt'];
  BlockChangedFilter: BlockChangedFilter;
  Int: Scalars['Int'];
  Block_height: Block_height;
  Bytes: Scalars['Bytes'];
  CommonGoodCreatedEvent: CommonGoodCreatedEvent;
  CommonGoodCreatedEvent_filter: CommonGoodCreatedEvent_filter;
  CommonGoodEventRecord: CommonGoodEventRecord;
  CommonGoodEventRecord_filter: CommonGoodEventRecord_filter;
  CommonGoodRecord: CommonGoodRecord;
  CommonGoodRecord_filter: CommonGoodRecord_filter;
  EoaEventRecord: EoaEventRecord;
  EoaEventRecord_filter: EoaEventRecord_filter;
  EoaRecord: EoaRecord;
  EoaRecord_filter: EoaRecord_filter;
  FactoryRecord: FactoryRecord;
  FactoryRecord_filter: FactoryRecord_filter;
  FundRaisingTimedOutEvent: FundRaisingTimedOutEvent;
  FundRaisingTimedOutEvent_filter: FundRaisingTimedOutEvent_filter;
  FundsClaimedEvent: FundsClaimedEvent;
  FundsClaimedEvent_filter: FundsClaimedEvent_filter;
  JudgeEvaluationTimedOutEvent: JudgeEvaluationTimedOutEvent;
  JudgeEvaluationTimedOutEvent_filter: JudgeEvaluationTimedOutEvent_filter;
  MetadataUpdatedEvent: MetadataUpdatedEvent;
  MetadataUpdatedEvent_filter: MetadataUpdatedEvent_filter;
  PledgeEvent: PledgeEvent;
  PledgeEventRecord: PledgeEventRecord;
  PledgeEventRecord_filter: PledgeEventRecord_filter;
  PledgeEvent_filter: PledgeEvent_filter;
  PledgeRecord: PledgeRecord;
  Boolean: Scalars['Boolean'];
  PledgeRecord_filter: PledgeRecord_filter;
  PledgeWithdrawnEvent: PledgeWithdrawnEvent;
  PledgeWithdrawnEvent_filter: PledgeWithdrawnEvent_filter;
  Query: {};
  Subscription: {};
  VerdictEvent: VerdictEvent;
  VerdictEvent_filter: VerdictEvent_filter;
  _Block_: _Block_;
  _Meta_: _Meta_;
}>;

export type entityDirectiveArgs = { };

export type entityDirectiveResolver<Result, Parent, ContextType = MeshContext, Args = entityDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type subgraphIdDirectiveArgs = {
  id: Scalars['String'];
};

export type subgraphIdDirectiveResolver<Result, Parent, ContextType = MeshContext, Args = subgraphIdDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type derivedFromDirectiveArgs = {
  field: Scalars['String'];
};

export type derivedFromDirectiveResolver<Result, Parent, ContextType = MeshContext, Args = derivedFromDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type AnnouncementEventResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['AnnouncementEvent'] = ResolversParentTypes['AnnouncementEvent']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  txHash?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGood?: Resolver<ResolversTypes['CommonGoodRecord'], ParentType, ContextType>;
  CID?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  message?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  by?: Resolver<ResolversTypes['EoaRecord'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export interface BigDecimalScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['BigDecimal'], any> {
  name: 'BigDecimal';
}

export interface BigIntScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['BigInt'], any> {
  name: 'BigInt';
}

export interface BytesScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Bytes'], any> {
  name: 'Bytes';
}

export type CommonGoodCreatedEventResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['CommonGoodCreatedEvent'] = ResolversParentTypes['CommonGoodCreatedEvent']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  txHash?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  factory?: Resolver<ResolversTypes['FactoryRecord'], ParentType, ContextType>;
  commonGood?: Resolver<ResolversTypes['CommonGoodRecord'], ParentType, ContextType>;
  CID?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  contents?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  by?: Resolver<ResolversTypes['EoaRecord'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type CommonGoodEventRecordResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['CommonGoodEventRecord'] = ResolversParentTypes['CommonGoodEventRecord']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  commonGood?: Resolver<ResolversTypes['CommonGoodRecord'], ParentType, ContextType>;
  txHash?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  created?: Resolver<Maybe<ResolversTypes['CommonGoodCreatedEvent']>, ParentType, ContextType>;
  pledged?: Resolver<Maybe<ResolversTypes['PledgeEvent']>, ParentType, ContextType>;
  withdrew?: Resolver<Maybe<ResolversTypes['PledgeWithdrawnEvent']>, ParentType, ContextType>;
  verdict?: Resolver<Maybe<ResolversTypes['VerdictEvent']>, ParentType, ContextType>;
  fundRaisingTimedOut?: Resolver<Maybe<ResolversTypes['FundRaisingTimedOutEvent']>, ParentType, ContextType>;
  judgementTimedOut?: Resolver<Maybe<ResolversTypes['JudgeEvaluationTimedOutEvent']>, ParentType, ContextType>;
  claimed?: Resolver<Maybe<ResolversTypes['FundsClaimedEvent']>, ParentType, ContextType>;
  announcement?: Resolver<Maybe<ResolversTypes['AnnouncementEvent']>, ParentType, ContextType>;
  metadata?: Resolver<Maybe<ResolversTypes['MetadataUpdatedEvent']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type CommonGoodRecordResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['CommonGoodRecord'] = ResolversParentTypes['CommonGoodRecord']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  contractAddress?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  initializerAddress?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  operatorAddress?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  judge?: Resolver<ResolversTypes['EoaRecord'], ParentType, ContextType>;
  metadataCID?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  metadataContents?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  minPledgeAmount?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  fundingDueAt?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  verdictDueAt?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  pledgeTokenAddress?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  factory?: Resolver<ResolversTypes['FactoryRecord'], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  state?: Resolver<ResolversTypes['CommonGoodRecordState'], ParentType, ContextType>;
  raisedAmount?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  withdrawnAmount?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  balance?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  pledges?: Resolver<Array<ResolversTypes['PledgeRecord']>, ParentType, ContextType, RequireFields<CommonGoodRecordpledgesArgs, 'skip' | 'first'>>;
  pledgerCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  withdrawnPledgerCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  createdEvent?: Resolver<ResolversTypes['CommonGoodCreatedEvent'], ParentType, ContextType>;
  pledgeWithdrawEvents?: Resolver<Array<ResolversTypes['PledgeWithdrawnEvent']>, ParentType, ContextType, RequireFields<CommonGoodRecordpledgeWithdrawEventsArgs, 'skip' | 'first'>>;
  pledgeEvents?: Resolver<Array<ResolversTypes['PledgeEvent']>, ParentType, ContextType, RequireFields<CommonGoodRecordpledgeEventsArgs, 'skip' | 'first'>>;
  verdictEvent?: Resolver<Maybe<ResolversTypes['VerdictEvent']>, ParentType, ContextType>;
  fundRaisingTimedOutEvent?: Resolver<Maybe<ResolversTypes['FundRaisingTimedOutEvent']>, ParentType, ContextType>;
  judgementTimedOutEvent?: Resolver<Maybe<ResolversTypes['JudgeEvaluationTimedOutEvent']>, ParentType, ContextType>;
  claimedEvent?: Resolver<Maybe<ResolversTypes['FundsClaimedEvent']>, ParentType, ContextType>;
  events?: Resolver<Array<ResolversTypes['CommonGoodEventRecord']>, ParentType, ContextType, RequireFields<CommonGoodRecordeventsArgs, 'skip' | 'first'>>;
  winner?: Resolver<Maybe<ResolversTypes['Bytes']>, ParentType, ContextType>;
  lastUpdateTime?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type EoaEventRecordResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['EoaEventRecord'] = ResolversParentTypes['EoaEventRecord']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  txHash?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  by?: Resolver<ResolversTypes['EoaRecord'], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  created?: Resolver<Maybe<ResolversTypes['CommonGoodCreatedEvent']>, ParentType, ContextType>;
  pledged?: Resolver<Maybe<ResolversTypes['PledgeEvent']>, ParentType, ContextType>;
  withdrew?: Resolver<Maybe<ResolversTypes['PledgeWithdrawnEvent']>, ParentType, ContextType>;
  verdict?: Resolver<Maybe<ResolversTypes['VerdictEvent']>, ParentType, ContextType>;
  claimed?: Resolver<Maybe<ResolversTypes['FundsClaimedEvent']>, ParentType, ContextType>;
  judgeMissedVerdict?: Resolver<Maybe<ResolversTypes['JudgeEvaluationTimedOutEvent']>, ParentType, ContextType>;
  operatorMissedFundraising?: Resolver<Maybe<ResolversTypes['FundRaisingTimedOutEvent']>, ParentType, ContextType>;
  updated?: Resolver<Maybe<ResolversTypes['MetadataUpdatedEvent']>, ParentType, ContextType>;
  announced?: Resolver<Maybe<ResolversTypes['AnnouncementEvent']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type EoaRecordResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['EoaRecord'] = ResolversParentTypes['EoaRecord']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  pledgeCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  withdrawCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  pledgeBestowed?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  pledgeWithdrew?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  claimedTotal?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  createdCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  pledgedCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  withdrewCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  verdictCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  claimedCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  judgeMissedVerdictCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  operatorMissedFundraisingCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  updatesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  announcementCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  pledges?: Resolver<Array<ResolversTypes['PledgeRecord']>, ParentType, ContextType, RequireFields<EoaRecordpledgesArgs, 'skip' | 'first'>>;
  createdEvents?: Resolver<Array<ResolversTypes['CommonGoodCreatedEvent']>, ParentType, ContextType, RequireFields<EoaRecordcreatedEventsArgs, 'skip' | 'first'>>;
  pledgedEvents?: Resolver<Array<ResolversTypes['PledgeEvent']>, ParentType, ContextType, RequireFields<EoaRecordpledgedEventsArgs, 'skip' | 'first'>>;
  withdrewEvents?: Resolver<Array<ResolversTypes['PledgeWithdrawnEvent']>, ParentType, ContextType, RequireFields<EoaRecordwithdrewEventsArgs, 'skip' | 'first'>>;
  verdictEvents?: Resolver<Array<ResolversTypes['VerdictEvent']>, ParentType, ContextType, RequireFields<EoaRecordverdictEventsArgs, 'skip' | 'first'>>;
  claimedEvents?: Resolver<Array<ResolversTypes['FundsClaimedEvent']>, ParentType, ContextType, RequireFields<EoaRecordclaimedEventsArgs, 'skip' | 'first'>>;
  judgeMissedVerdictEvents?: Resolver<Array<ResolversTypes['JudgeEvaluationTimedOutEvent']>, ParentType, ContextType, RequireFields<EoaRecordjudgeMissedVerdictEventsArgs, 'skip' | 'first'>>;
  operatorMissedFundraisingEvents?: Resolver<Array<ResolversTypes['FundRaisingTimedOutEvent']>, ParentType, ContextType, RequireFields<EoaRecordoperatorMissedFundraisingEventsArgs, 'skip' | 'first'>>;
  updatesEvents?: Resolver<Array<ResolversTypes['MetadataUpdatedEvent']>, ParentType, ContextType, RequireFields<EoaRecordupdatesEventsArgs, 'skip' | 'first'>>;
  announcementEvents?: Resolver<Maybe<ResolversTypes['AnnouncementEvent']>, ParentType, ContextType>;
  events?: Resolver<Array<ResolversTypes['EoaEventRecord']>, ParentType, ContextType, RequireFields<EoaRecordeventsArgs, 'skip' | 'first'>>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type FactoryRecordResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['FactoryRecord'] = ResolversParentTypes['FactoryRecord']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  count?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGoods?: Resolver<Array<ResolversTypes['CommonGoodRecord']>, ParentType, ContextType, RequireFields<FactoryRecordcommonGoodsArgs, 'skip' | 'first'>>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type FundRaisingTimedOutEventResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['FundRaisingTimedOutEvent'] = ResolversParentTypes['FundRaisingTimedOutEvent']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  txHash?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGood?: Resolver<ResolversTypes['CommonGoodRecord'], ParentType, ContextType>;
  fundsRaised?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  operator?: Resolver<ResolversTypes['EoaRecord'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type FundsClaimedEventResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['FundsClaimedEvent'] = ResolversParentTypes['FundsClaimedEvent']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  txHash?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGood?: Resolver<ResolversTypes['CommonGoodRecord'], ParentType, ContextType>;
  by?: Resolver<ResolversTypes['EoaRecord'], ParentType, ContextType>;
  amount?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type JudgeEvaluationTimedOutEventResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['JudgeEvaluationTimedOutEvent'] = ResolversParentTypes['JudgeEvaluationTimedOutEvent']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  txHash?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGood?: Resolver<ResolversTypes['CommonGoodRecord'], ParentType, ContextType>;
  judge?: Resolver<ResolversTypes['EoaRecord'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type MetadataUpdatedEventResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['MetadataUpdatedEvent'] = ResolversParentTypes['MetadataUpdatedEvent']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  txHash?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGood?: Resolver<ResolversTypes['CommonGoodRecord'], ParentType, ContextType>;
  CID?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  contents?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  by?: Resolver<ResolversTypes['EoaRecord'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type PledgeEventResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['PledgeEvent'] = ResolversParentTypes['PledgeEvent']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  txHash?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGood?: Resolver<ResolversTypes['CommonGoodRecord'], ParentType, ContextType>;
  pledge?: Resolver<ResolversTypes['PledgeRecord'], ParentType, ContextType>;
  comment?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  amount?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  by?: Resolver<ResolversTypes['EoaRecord'], ParentType, ContextType>;
  pledgeBalance?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  pledgeRaised?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  pledgeWithdrawnAmount?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  pledgePledges?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  pledgeWithdrawCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  commonGoodRaised?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGoodBalance?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGoodWithdrawnAmount?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGoodPledgerCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type PledgeEventRecordResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['PledgeEventRecord'] = ResolversParentTypes['PledgeEventRecord']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  txHash?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  pledge?: Resolver<ResolversTypes['PledgeRecord'], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  pledged?: Resolver<Maybe<ResolversTypes['PledgeEvent']>, ParentType, ContextType>;
  withdrew?: Resolver<Maybe<ResolversTypes['PledgeWithdrawnEvent']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type PledgeRecordResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['PledgeRecord'] = ResolversParentTypes['PledgeRecord']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  by?: Resolver<ResolversTypes['EoaRecord'], ParentType, ContextType>;
  commonGood?: Resolver<ResolversTypes['CommonGoodRecord'], ParentType, ContextType>;
  balance?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  raised?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  withdrawnAmount?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  pledges?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  withdrawCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  withdrawn?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  pledgeEvents?: Resolver<Array<ResolversTypes['PledgeEvent']>, ParentType, ContextType, RequireFields<PledgeRecordpledgeEventsArgs, 'skip' | 'first'>>;
  withdrawEvent?: Resolver<Array<ResolversTypes['PledgeWithdrawnEvent']>, ParentType, ContextType, RequireFields<PledgeRecordwithdrawEventArgs, 'skip' | 'first'>>;
  events?: Resolver<Array<ResolversTypes['PledgeEventRecord']>, ParentType, ContextType, RequireFields<PledgeRecordeventsArgs, 'skip' | 'first'>>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type PledgeWithdrawnEventResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['PledgeWithdrawnEvent'] = ResolversParentTypes['PledgeWithdrawnEvent']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  txHash?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGood?: Resolver<ResolversTypes['CommonGoodRecord'], ParentType, ContextType>;
  pledge?: Resolver<ResolversTypes['PledgeRecord'], ParentType, ContextType>;
  comment?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  amountWithdrawn?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  by?: Resolver<ResolversTypes['EoaRecord'], ParentType, ContextType>;
  pledgeBalance?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  pledgeRaised?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  pledgeWithdrawnAmount?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  pledgePledges?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  pledgeWithdrawCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  commonGoodRaised?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGoodBalance?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGoodWithdrawnAmount?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGoodPledgerCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  factoryRecord?: Resolver<Maybe<ResolversTypes['FactoryRecord']>, ParentType, ContextType, RequireFields<QueryfactoryRecordArgs, 'id' | 'subgraphError'>>;
  factoryRecords?: Resolver<Array<ResolversTypes['FactoryRecord']>, ParentType, ContextType, RequireFields<QueryfactoryRecordsArgs, 'skip' | 'first' | 'subgraphError'>>;
  commonGoodCreatedEvent?: Resolver<Maybe<ResolversTypes['CommonGoodCreatedEvent']>, ParentType, ContextType, RequireFields<QuerycommonGoodCreatedEventArgs, 'id' | 'subgraphError'>>;
  commonGoodCreatedEvents?: Resolver<Array<ResolversTypes['CommonGoodCreatedEvent']>, ParentType, ContextType, RequireFields<QuerycommonGoodCreatedEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  pledgeEvent?: Resolver<Maybe<ResolversTypes['PledgeEvent']>, ParentType, ContextType, RequireFields<QuerypledgeEventArgs, 'id' | 'subgraphError'>>;
  pledgeEvents?: Resolver<Array<ResolversTypes['PledgeEvent']>, ParentType, ContextType, RequireFields<QuerypledgeEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  pledgeWithdrawnEvent?: Resolver<Maybe<ResolversTypes['PledgeWithdrawnEvent']>, ParentType, ContextType, RequireFields<QuerypledgeWithdrawnEventArgs, 'id' | 'subgraphError'>>;
  pledgeWithdrawnEvents?: Resolver<Array<ResolversTypes['PledgeWithdrawnEvent']>, ParentType, ContextType, RequireFields<QuerypledgeWithdrawnEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  metadataUpdatedEvent?: Resolver<Maybe<ResolversTypes['MetadataUpdatedEvent']>, ParentType, ContextType, RequireFields<QuerymetadataUpdatedEventArgs, 'id' | 'subgraphError'>>;
  metadataUpdatedEvents?: Resolver<Array<ResolversTypes['MetadataUpdatedEvent']>, ParentType, ContextType, RequireFields<QuerymetadataUpdatedEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  announcementEvent?: Resolver<Maybe<ResolversTypes['AnnouncementEvent']>, ParentType, ContextType, RequireFields<QueryannouncementEventArgs, 'id' | 'subgraphError'>>;
  announcementEvents?: Resolver<Array<ResolversTypes['AnnouncementEvent']>, ParentType, ContextType, RequireFields<QueryannouncementEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  verdictEvent?: Resolver<Maybe<ResolversTypes['VerdictEvent']>, ParentType, ContextType, RequireFields<QueryverdictEventArgs, 'id' | 'subgraphError'>>;
  verdictEvents?: Resolver<Array<ResolversTypes['VerdictEvent']>, ParentType, ContextType, RequireFields<QueryverdictEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  fundRaisingTimedOutEvent?: Resolver<Maybe<ResolversTypes['FundRaisingTimedOutEvent']>, ParentType, ContextType, RequireFields<QueryfundRaisingTimedOutEventArgs, 'id' | 'subgraphError'>>;
  fundRaisingTimedOutEvents?: Resolver<Array<ResolversTypes['FundRaisingTimedOutEvent']>, ParentType, ContextType, RequireFields<QueryfundRaisingTimedOutEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  judgeEvaluationTimedOutEvent?: Resolver<Maybe<ResolversTypes['JudgeEvaluationTimedOutEvent']>, ParentType, ContextType, RequireFields<QueryjudgeEvaluationTimedOutEventArgs, 'id' | 'subgraphError'>>;
  judgeEvaluationTimedOutEvents?: Resolver<Array<ResolversTypes['JudgeEvaluationTimedOutEvent']>, ParentType, ContextType, RequireFields<QueryjudgeEvaluationTimedOutEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  fundsClaimedEvent?: Resolver<Maybe<ResolversTypes['FundsClaimedEvent']>, ParentType, ContextType, RequireFields<QueryfundsClaimedEventArgs, 'id' | 'subgraphError'>>;
  fundsClaimedEvents?: Resolver<Array<ResolversTypes['FundsClaimedEvent']>, ParentType, ContextType, RequireFields<QueryfundsClaimedEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  commonGoodEventRecord?: Resolver<Maybe<ResolversTypes['CommonGoodEventRecord']>, ParentType, ContextType, RequireFields<QuerycommonGoodEventRecordArgs, 'id' | 'subgraphError'>>;
  commonGoodEventRecords?: Resolver<Array<ResolversTypes['CommonGoodEventRecord']>, ParentType, ContextType, RequireFields<QuerycommonGoodEventRecordsArgs, 'skip' | 'first' | 'subgraphError'>>;
  commonGoodRecord?: Resolver<Maybe<ResolversTypes['CommonGoodRecord']>, ParentType, ContextType, RequireFields<QuerycommonGoodRecordArgs, 'id' | 'subgraphError'>>;
  commonGoodRecords?: Resolver<Array<ResolversTypes['CommonGoodRecord']>, ParentType, ContextType, RequireFields<QuerycommonGoodRecordsArgs, 'skip' | 'first' | 'subgraphError'>>;
  pledgeEventRecord?: Resolver<Maybe<ResolversTypes['PledgeEventRecord']>, ParentType, ContextType, RequireFields<QuerypledgeEventRecordArgs, 'id' | 'subgraphError'>>;
  pledgeEventRecords?: Resolver<Array<ResolversTypes['PledgeEventRecord']>, ParentType, ContextType, RequireFields<QuerypledgeEventRecordsArgs, 'skip' | 'first' | 'subgraphError'>>;
  pledgeRecord?: Resolver<Maybe<ResolversTypes['PledgeRecord']>, ParentType, ContextType, RequireFields<QuerypledgeRecordArgs, 'id' | 'subgraphError'>>;
  pledgeRecords?: Resolver<Array<ResolversTypes['PledgeRecord']>, ParentType, ContextType, RequireFields<QuerypledgeRecordsArgs, 'skip' | 'first' | 'subgraphError'>>;
  eoaEventRecord?: Resolver<Maybe<ResolversTypes['EoaEventRecord']>, ParentType, ContextType, RequireFields<QueryeoaEventRecordArgs, 'id' | 'subgraphError'>>;
  eoaEventRecords?: Resolver<Array<ResolversTypes['EoaEventRecord']>, ParentType, ContextType, RequireFields<QueryeoaEventRecordsArgs, 'skip' | 'first' | 'subgraphError'>>;
  eoaRecord?: Resolver<Maybe<ResolversTypes['EoaRecord']>, ParentType, ContextType, RequireFields<QueryeoaRecordArgs, 'id' | 'subgraphError'>>;
  eoaRecords?: Resolver<Array<ResolversTypes['EoaRecord']>, ParentType, ContextType, RequireFields<QueryeoaRecordsArgs, 'skip' | 'first' | 'subgraphError'>>;
  _meta?: Resolver<Maybe<ResolversTypes['_Meta_']>, ParentType, ContextType, Partial<Query_metaArgs>>;
}>;

export type SubscriptionResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['Subscription'] = ResolversParentTypes['Subscription']> = ResolversObject<{
  factoryRecord?: SubscriptionResolver<Maybe<ResolversTypes['FactoryRecord']>, "factoryRecord", ParentType, ContextType, RequireFields<SubscriptionfactoryRecordArgs, 'id' | 'subgraphError'>>;
  factoryRecords?: SubscriptionResolver<Array<ResolversTypes['FactoryRecord']>, "factoryRecords", ParentType, ContextType, RequireFields<SubscriptionfactoryRecordsArgs, 'skip' | 'first' | 'subgraphError'>>;
  commonGoodCreatedEvent?: SubscriptionResolver<Maybe<ResolversTypes['CommonGoodCreatedEvent']>, "commonGoodCreatedEvent", ParentType, ContextType, RequireFields<SubscriptioncommonGoodCreatedEventArgs, 'id' | 'subgraphError'>>;
  commonGoodCreatedEvents?: SubscriptionResolver<Array<ResolversTypes['CommonGoodCreatedEvent']>, "commonGoodCreatedEvents", ParentType, ContextType, RequireFields<SubscriptioncommonGoodCreatedEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  pledgeEvent?: SubscriptionResolver<Maybe<ResolversTypes['PledgeEvent']>, "pledgeEvent", ParentType, ContextType, RequireFields<SubscriptionpledgeEventArgs, 'id' | 'subgraphError'>>;
  pledgeEvents?: SubscriptionResolver<Array<ResolversTypes['PledgeEvent']>, "pledgeEvents", ParentType, ContextType, RequireFields<SubscriptionpledgeEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  pledgeWithdrawnEvent?: SubscriptionResolver<Maybe<ResolversTypes['PledgeWithdrawnEvent']>, "pledgeWithdrawnEvent", ParentType, ContextType, RequireFields<SubscriptionpledgeWithdrawnEventArgs, 'id' | 'subgraphError'>>;
  pledgeWithdrawnEvents?: SubscriptionResolver<Array<ResolversTypes['PledgeWithdrawnEvent']>, "pledgeWithdrawnEvents", ParentType, ContextType, RequireFields<SubscriptionpledgeWithdrawnEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  metadataUpdatedEvent?: SubscriptionResolver<Maybe<ResolversTypes['MetadataUpdatedEvent']>, "metadataUpdatedEvent", ParentType, ContextType, RequireFields<SubscriptionmetadataUpdatedEventArgs, 'id' | 'subgraphError'>>;
  metadataUpdatedEvents?: SubscriptionResolver<Array<ResolversTypes['MetadataUpdatedEvent']>, "metadataUpdatedEvents", ParentType, ContextType, RequireFields<SubscriptionmetadataUpdatedEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  announcementEvent?: SubscriptionResolver<Maybe<ResolversTypes['AnnouncementEvent']>, "announcementEvent", ParentType, ContextType, RequireFields<SubscriptionannouncementEventArgs, 'id' | 'subgraphError'>>;
  announcementEvents?: SubscriptionResolver<Array<ResolversTypes['AnnouncementEvent']>, "announcementEvents", ParentType, ContextType, RequireFields<SubscriptionannouncementEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  verdictEvent?: SubscriptionResolver<Maybe<ResolversTypes['VerdictEvent']>, "verdictEvent", ParentType, ContextType, RequireFields<SubscriptionverdictEventArgs, 'id' | 'subgraphError'>>;
  verdictEvents?: SubscriptionResolver<Array<ResolversTypes['VerdictEvent']>, "verdictEvents", ParentType, ContextType, RequireFields<SubscriptionverdictEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  fundRaisingTimedOutEvent?: SubscriptionResolver<Maybe<ResolversTypes['FundRaisingTimedOutEvent']>, "fundRaisingTimedOutEvent", ParentType, ContextType, RequireFields<SubscriptionfundRaisingTimedOutEventArgs, 'id' | 'subgraphError'>>;
  fundRaisingTimedOutEvents?: SubscriptionResolver<Array<ResolversTypes['FundRaisingTimedOutEvent']>, "fundRaisingTimedOutEvents", ParentType, ContextType, RequireFields<SubscriptionfundRaisingTimedOutEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  judgeEvaluationTimedOutEvent?: SubscriptionResolver<Maybe<ResolversTypes['JudgeEvaluationTimedOutEvent']>, "judgeEvaluationTimedOutEvent", ParentType, ContextType, RequireFields<SubscriptionjudgeEvaluationTimedOutEventArgs, 'id' | 'subgraphError'>>;
  judgeEvaluationTimedOutEvents?: SubscriptionResolver<Array<ResolversTypes['JudgeEvaluationTimedOutEvent']>, "judgeEvaluationTimedOutEvents", ParentType, ContextType, RequireFields<SubscriptionjudgeEvaluationTimedOutEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  fundsClaimedEvent?: SubscriptionResolver<Maybe<ResolversTypes['FundsClaimedEvent']>, "fundsClaimedEvent", ParentType, ContextType, RequireFields<SubscriptionfundsClaimedEventArgs, 'id' | 'subgraphError'>>;
  fundsClaimedEvents?: SubscriptionResolver<Array<ResolversTypes['FundsClaimedEvent']>, "fundsClaimedEvents", ParentType, ContextType, RequireFields<SubscriptionfundsClaimedEventsArgs, 'skip' | 'first' | 'subgraphError'>>;
  commonGoodEventRecord?: SubscriptionResolver<Maybe<ResolversTypes['CommonGoodEventRecord']>, "commonGoodEventRecord", ParentType, ContextType, RequireFields<SubscriptioncommonGoodEventRecordArgs, 'id' | 'subgraphError'>>;
  commonGoodEventRecords?: SubscriptionResolver<Array<ResolversTypes['CommonGoodEventRecord']>, "commonGoodEventRecords", ParentType, ContextType, RequireFields<SubscriptioncommonGoodEventRecordsArgs, 'skip' | 'first' | 'subgraphError'>>;
  commonGoodRecord?: SubscriptionResolver<Maybe<ResolversTypes['CommonGoodRecord']>, "commonGoodRecord", ParentType, ContextType, RequireFields<SubscriptioncommonGoodRecordArgs, 'id' | 'subgraphError'>>;
  commonGoodRecords?: SubscriptionResolver<Array<ResolversTypes['CommonGoodRecord']>, "commonGoodRecords", ParentType, ContextType, RequireFields<SubscriptioncommonGoodRecordsArgs, 'skip' | 'first' | 'subgraphError'>>;
  pledgeEventRecord?: SubscriptionResolver<Maybe<ResolversTypes['PledgeEventRecord']>, "pledgeEventRecord", ParentType, ContextType, RequireFields<SubscriptionpledgeEventRecordArgs, 'id' | 'subgraphError'>>;
  pledgeEventRecords?: SubscriptionResolver<Array<ResolversTypes['PledgeEventRecord']>, "pledgeEventRecords", ParentType, ContextType, RequireFields<SubscriptionpledgeEventRecordsArgs, 'skip' | 'first' | 'subgraphError'>>;
  pledgeRecord?: SubscriptionResolver<Maybe<ResolversTypes['PledgeRecord']>, "pledgeRecord", ParentType, ContextType, RequireFields<SubscriptionpledgeRecordArgs, 'id' | 'subgraphError'>>;
  pledgeRecords?: SubscriptionResolver<Array<ResolversTypes['PledgeRecord']>, "pledgeRecords", ParentType, ContextType, RequireFields<SubscriptionpledgeRecordsArgs, 'skip' | 'first' | 'subgraphError'>>;
  eoaEventRecord?: SubscriptionResolver<Maybe<ResolversTypes['EoaEventRecord']>, "eoaEventRecord", ParentType, ContextType, RequireFields<SubscriptioneoaEventRecordArgs, 'id' | 'subgraphError'>>;
  eoaEventRecords?: SubscriptionResolver<Array<ResolversTypes['EoaEventRecord']>, "eoaEventRecords", ParentType, ContextType, RequireFields<SubscriptioneoaEventRecordsArgs, 'skip' | 'first' | 'subgraphError'>>;
  eoaRecord?: SubscriptionResolver<Maybe<ResolversTypes['EoaRecord']>, "eoaRecord", ParentType, ContextType, RequireFields<SubscriptioneoaRecordArgs, 'id' | 'subgraphError'>>;
  eoaRecords?: SubscriptionResolver<Array<ResolversTypes['EoaRecord']>, "eoaRecords", ParentType, ContextType, RequireFields<SubscriptioneoaRecordsArgs, 'skip' | 'first' | 'subgraphError'>>;
  _meta?: SubscriptionResolver<Maybe<ResolversTypes['_Meta_']>, "_meta", ParentType, ContextType, Partial<Subscription_metaArgs>>;
}>;

export type VerdictEventResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['VerdictEvent'] = ResolversParentTypes['VerdictEvent']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  txHash?: Resolver<ResolversTypes['Bytes'], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  commonGood?: Resolver<ResolversTypes['CommonGoodRecord'], ParentType, ContextType>;
  winner?: Resolver<ResolversTypes['EoaRecord'], ParentType, ContextType>;
  comment?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  raised?: Resolver<ResolversTypes['BigInt'], ParentType, ContextType>;
  by?: Resolver<ResolversTypes['EoaRecord'], ParentType, ContextType>;
  success?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type _Block_Resolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['_Block_'] = ResolversParentTypes['_Block_']> = ResolversObject<{
  hash?: Resolver<Maybe<ResolversTypes['Bytes']>, ParentType, ContextType>;
  number?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type _Meta_Resolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['_Meta_'] = ResolversParentTypes['_Meta_']> = ResolversObject<{
  block?: Resolver<ResolversTypes['_Block_'], ParentType, ContextType>;
  deployment?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  hasIndexingErrors?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Resolvers<ContextType = MeshContext> = ResolversObject<{
  AnnouncementEvent?: AnnouncementEventResolvers<ContextType>;
  BigDecimal?: GraphQLScalarType;
  BigInt?: GraphQLScalarType;
  Bytes?: GraphQLScalarType;
  CommonGoodCreatedEvent?: CommonGoodCreatedEventResolvers<ContextType>;
  CommonGoodEventRecord?: CommonGoodEventRecordResolvers<ContextType>;
  CommonGoodRecord?: CommonGoodRecordResolvers<ContextType>;
  EoaEventRecord?: EoaEventRecordResolvers<ContextType>;
  EoaRecord?: EoaRecordResolvers<ContextType>;
  FactoryRecord?: FactoryRecordResolvers<ContextType>;
  FundRaisingTimedOutEvent?: FundRaisingTimedOutEventResolvers<ContextType>;
  FundsClaimedEvent?: FundsClaimedEventResolvers<ContextType>;
  JudgeEvaluationTimedOutEvent?: JudgeEvaluationTimedOutEventResolvers<ContextType>;
  MetadataUpdatedEvent?: MetadataUpdatedEventResolvers<ContextType>;
  PledgeEvent?: PledgeEventResolvers<ContextType>;
  PledgeEventRecord?: PledgeEventRecordResolvers<ContextType>;
  PledgeRecord?: PledgeRecordResolvers<ContextType>;
  PledgeWithdrawnEvent?: PledgeWithdrawnEventResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
  VerdictEvent?: VerdictEventResolvers<ContextType>;
  _Block_?: _Block_Resolvers<ContextType>;
  _Meta_?: _Meta_Resolvers<ContextType>;
}>;

export type DirectiveResolvers<ContextType = MeshContext> = ResolversObject<{
  entity?: entityDirectiveResolver<any, any, ContextType>;
  subgraphId?: subgraphIdDirectiveResolver<any, any, ContextType>;
  derivedFrom?: derivedFromDirectiveResolver<any, any, ContextType>;
}>;

import { MeshContext as BaseMeshContext, MeshInstance } from '@graphql-mesh/runtime';

import { InContextSdkMethod } from '@graphql-mesh/types';


    export namespace CommonGoodTypes {
      export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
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

export type AnnouncementEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  CID: Scalars['Bytes'];
  message: Scalars['String'];
  by: EoaRecord;
};

export type AnnouncementEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  CID?: InputMaybe<Scalars['Bytes']>;
  CID_not?: InputMaybe<Scalars['Bytes']>;
  CID_in?: InputMaybe<Array<Scalars['Bytes']>>;
  CID_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  CID_contains?: InputMaybe<Scalars['Bytes']>;
  CID_not_contains?: InputMaybe<Scalars['Bytes']>;
  message?: InputMaybe<Scalars['String']>;
  message_not?: InputMaybe<Scalars['String']>;
  message_gt?: InputMaybe<Scalars['String']>;
  message_lt?: InputMaybe<Scalars['String']>;
  message_gte?: InputMaybe<Scalars['String']>;
  message_lte?: InputMaybe<Scalars['String']>;
  message_in?: InputMaybe<Array<Scalars['String']>>;
  message_not_in?: InputMaybe<Array<Scalars['String']>>;
  message_contains?: InputMaybe<Scalars['String']>;
  message_contains_nocase?: InputMaybe<Scalars['String']>;
  message_not_contains?: InputMaybe<Scalars['String']>;
  message_not_contains_nocase?: InputMaybe<Scalars['String']>;
  message_starts_with?: InputMaybe<Scalars['String']>;
  message_starts_with_nocase?: InputMaybe<Scalars['String']>;
  message_not_starts_with?: InputMaybe<Scalars['String']>;
  message_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  message_ends_with?: InputMaybe<Scalars['String']>;
  message_ends_with_nocase?: InputMaybe<Scalars['String']>;
  message_not_ends_with?: InputMaybe<Scalars['String']>;
  message_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type AnnouncementEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'CID'
  | 'message'
  | 'by';

export type BlockChangedFilter = {
  number_gte: Scalars['Int'];
};

export type Block_height = {
  hash?: InputMaybe<Scalars['Bytes']>;
  number?: InputMaybe<Scalars['Int']>;
  number_gte?: InputMaybe<Scalars['Int']>;
};

export type CommonGoodCreatedEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  factory: FactoryRecord;
  commonGood: CommonGoodRecord;
  CID: Scalars['Bytes'];
  contents: Scalars['String'];
  by: EoaRecord;
};

export type CommonGoodCreatedEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  factory?: InputMaybe<Scalars['String']>;
  factory_not?: InputMaybe<Scalars['String']>;
  factory_gt?: InputMaybe<Scalars['String']>;
  factory_lt?: InputMaybe<Scalars['String']>;
  factory_gte?: InputMaybe<Scalars['String']>;
  factory_lte?: InputMaybe<Scalars['String']>;
  factory_in?: InputMaybe<Array<Scalars['String']>>;
  factory_not_in?: InputMaybe<Array<Scalars['String']>>;
  factory_contains?: InputMaybe<Scalars['String']>;
  factory_contains_nocase?: InputMaybe<Scalars['String']>;
  factory_not_contains?: InputMaybe<Scalars['String']>;
  factory_not_contains_nocase?: InputMaybe<Scalars['String']>;
  factory_starts_with?: InputMaybe<Scalars['String']>;
  factory_starts_with_nocase?: InputMaybe<Scalars['String']>;
  factory_not_starts_with?: InputMaybe<Scalars['String']>;
  factory_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  factory_ends_with?: InputMaybe<Scalars['String']>;
  factory_ends_with_nocase?: InputMaybe<Scalars['String']>;
  factory_not_ends_with?: InputMaybe<Scalars['String']>;
  factory_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  CID?: InputMaybe<Scalars['Bytes']>;
  CID_not?: InputMaybe<Scalars['Bytes']>;
  CID_in?: InputMaybe<Array<Scalars['Bytes']>>;
  CID_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  CID_contains?: InputMaybe<Scalars['Bytes']>;
  CID_not_contains?: InputMaybe<Scalars['Bytes']>;
  contents?: InputMaybe<Scalars['String']>;
  contents_not?: InputMaybe<Scalars['String']>;
  contents_gt?: InputMaybe<Scalars['String']>;
  contents_lt?: InputMaybe<Scalars['String']>;
  contents_gte?: InputMaybe<Scalars['String']>;
  contents_lte?: InputMaybe<Scalars['String']>;
  contents_in?: InputMaybe<Array<Scalars['String']>>;
  contents_not_in?: InputMaybe<Array<Scalars['String']>>;
  contents_contains?: InputMaybe<Scalars['String']>;
  contents_contains_nocase?: InputMaybe<Scalars['String']>;
  contents_not_contains?: InputMaybe<Scalars['String']>;
  contents_not_contains_nocase?: InputMaybe<Scalars['String']>;
  contents_starts_with?: InputMaybe<Scalars['String']>;
  contents_starts_with_nocase?: InputMaybe<Scalars['String']>;
  contents_not_starts_with?: InputMaybe<Scalars['String']>;
  contents_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  contents_ends_with?: InputMaybe<Scalars['String']>;
  contents_ends_with_nocase?: InputMaybe<Scalars['String']>;
  contents_not_ends_with?: InputMaybe<Scalars['String']>;
  contents_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type CommonGoodCreatedEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'factory'
  | 'commonGood'
  | 'CID'
  | 'contents'
  | 'by';

export type CommonGoodEventRecord = {
  id: Scalars['ID'];
  commonGood: CommonGoodRecord;
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  created?: Maybe<CommonGoodCreatedEvent>;
  pledged?: Maybe<PledgeEvent>;
  withdrew?: Maybe<PledgeWithdrawnEvent>;
  verdict?: Maybe<VerdictEvent>;
  fundRaisingTimedOut?: Maybe<FundRaisingTimedOutEvent>;
  judgementTimedOut?: Maybe<JudgeEvaluationTimedOutEvent>;
  claimed?: Maybe<FundsClaimedEvent>;
  announcement?: Maybe<AnnouncementEvent>;
  metadata?: Maybe<MetadataUpdatedEvent>;
};

export type CommonGoodEventRecord_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  created?: InputMaybe<Scalars['String']>;
  created_not?: InputMaybe<Scalars['String']>;
  created_gt?: InputMaybe<Scalars['String']>;
  created_lt?: InputMaybe<Scalars['String']>;
  created_gte?: InputMaybe<Scalars['String']>;
  created_lte?: InputMaybe<Scalars['String']>;
  created_in?: InputMaybe<Array<Scalars['String']>>;
  created_not_in?: InputMaybe<Array<Scalars['String']>>;
  created_contains?: InputMaybe<Scalars['String']>;
  created_contains_nocase?: InputMaybe<Scalars['String']>;
  created_not_contains?: InputMaybe<Scalars['String']>;
  created_not_contains_nocase?: InputMaybe<Scalars['String']>;
  created_starts_with?: InputMaybe<Scalars['String']>;
  created_starts_with_nocase?: InputMaybe<Scalars['String']>;
  created_not_starts_with?: InputMaybe<Scalars['String']>;
  created_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  created_ends_with?: InputMaybe<Scalars['String']>;
  created_ends_with_nocase?: InputMaybe<Scalars['String']>;
  created_not_ends_with?: InputMaybe<Scalars['String']>;
  created_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledged?: InputMaybe<Scalars['String']>;
  pledged_not?: InputMaybe<Scalars['String']>;
  pledged_gt?: InputMaybe<Scalars['String']>;
  pledged_lt?: InputMaybe<Scalars['String']>;
  pledged_gte?: InputMaybe<Scalars['String']>;
  pledged_lte?: InputMaybe<Scalars['String']>;
  pledged_in?: InputMaybe<Array<Scalars['String']>>;
  pledged_not_in?: InputMaybe<Array<Scalars['String']>>;
  pledged_contains?: InputMaybe<Scalars['String']>;
  pledged_contains_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_contains?: InputMaybe<Scalars['String']>;
  pledged_not_contains_nocase?: InputMaybe<Scalars['String']>;
  pledged_starts_with?: InputMaybe<Scalars['String']>;
  pledged_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_starts_with?: InputMaybe<Scalars['String']>;
  pledged_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_ends_with?: InputMaybe<Scalars['String']>;
  pledged_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_ends_with?: InputMaybe<Scalars['String']>;
  pledged_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew?: InputMaybe<Scalars['String']>;
  withdrew_not?: InputMaybe<Scalars['String']>;
  withdrew_gt?: InputMaybe<Scalars['String']>;
  withdrew_lt?: InputMaybe<Scalars['String']>;
  withdrew_gte?: InputMaybe<Scalars['String']>;
  withdrew_lte?: InputMaybe<Scalars['String']>;
  withdrew_in?: InputMaybe<Array<Scalars['String']>>;
  withdrew_not_in?: InputMaybe<Array<Scalars['String']>>;
  withdrew_contains?: InputMaybe<Scalars['String']>;
  withdrew_contains_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_contains?: InputMaybe<Scalars['String']>;
  withdrew_not_contains_nocase?: InputMaybe<Scalars['String']>;
  withdrew_starts_with?: InputMaybe<Scalars['String']>;
  withdrew_starts_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_starts_with?: InputMaybe<Scalars['String']>;
  withdrew_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_ends_with?: InputMaybe<Scalars['String']>;
  withdrew_ends_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_ends_with?: InputMaybe<Scalars['String']>;
  withdrew_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  verdict?: InputMaybe<Scalars['String']>;
  verdict_not?: InputMaybe<Scalars['String']>;
  verdict_gt?: InputMaybe<Scalars['String']>;
  verdict_lt?: InputMaybe<Scalars['String']>;
  verdict_gte?: InputMaybe<Scalars['String']>;
  verdict_lte?: InputMaybe<Scalars['String']>;
  verdict_in?: InputMaybe<Array<Scalars['String']>>;
  verdict_not_in?: InputMaybe<Array<Scalars['String']>>;
  verdict_contains?: InputMaybe<Scalars['String']>;
  verdict_contains_nocase?: InputMaybe<Scalars['String']>;
  verdict_not_contains?: InputMaybe<Scalars['String']>;
  verdict_not_contains_nocase?: InputMaybe<Scalars['String']>;
  verdict_starts_with?: InputMaybe<Scalars['String']>;
  verdict_starts_with_nocase?: InputMaybe<Scalars['String']>;
  verdict_not_starts_with?: InputMaybe<Scalars['String']>;
  verdict_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  verdict_ends_with?: InputMaybe<Scalars['String']>;
  verdict_ends_with_nocase?: InputMaybe<Scalars['String']>;
  verdict_not_ends_with?: InputMaybe<Scalars['String']>;
  verdict_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_not?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_gt?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_lt?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_gte?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_lte?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_in?: InputMaybe<Array<Scalars['String']>>;
  fundRaisingTimedOut_not_in?: InputMaybe<Array<Scalars['String']>>;
  fundRaisingTimedOut_contains?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_contains_nocase?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_not_contains?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_not_contains_nocase?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_starts_with?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_starts_with_nocase?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_not_starts_with?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_ends_with?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_ends_with_nocase?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_not_ends_with?: InputMaybe<Scalars['String']>;
  fundRaisingTimedOut_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  judgementTimedOut?: InputMaybe<Scalars['String']>;
  judgementTimedOut_not?: InputMaybe<Scalars['String']>;
  judgementTimedOut_gt?: InputMaybe<Scalars['String']>;
  judgementTimedOut_lt?: InputMaybe<Scalars['String']>;
  judgementTimedOut_gte?: InputMaybe<Scalars['String']>;
  judgementTimedOut_lte?: InputMaybe<Scalars['String']>;
  judgementTimedOut_in?: InputMaybe<Array<Scalars['String']>>;
  judgementTimedOut_not_in?: InputMaybe<Array<Scalars['String']>>;
  judgementTimedOut_contains?: InputMaybe<Scalars['String']>;
  judgementTimedOut_contains_nocase?: InputMaybe<Scalars['String']>;
  judgementTimedOut_not_contains?: InputMaybe<Scalars['String']>;
  judgementTimedOut_not_contains_nocase?: InputMaybe<Scalars['String']>;
  judgementTimedOut_starts_with?: InputMaybe<Scalars['String']>;
  judgementTimedOut_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judgementTimedOut_not_starts_with?: InputMaybe<Scalars['String']>;
  judgementTimedOut_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judgementTimedOut_ends_with?: InputMaybe<Scalars['String']>;
  judgementTimedOut_ends_with_nocase?: InputMaybe<Scalars['String']>;
  judgementTimedOut_not_ends_with?: InputMaybe<Scalars['String']>;
  judgementTimedOut_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  claimed?: InputMaybe<Scalars['String']>;
  claimed_not?: InputMaybe<Scalars['String']>;
  claimed_gt?: InputMaybe<Scalars['String']>;
  claimed_lt?: InputMaybe<Scalars['String']>;
  claimed_gte?: InputMaybe<Scalars['String']>;
  claimed_lte?: InputMaybe<Scalars['String']>;
  claimed_in?: InputMaybe<Array<Scalars['String']>>;
  claimed_not_in?: InputMaybe<Array<Scalars['String']>>;
  claimed_contains?: InputMaybe<Scalars['String']>;
  claimed_contains_nocase?: InputMaybe<Scalars['String']>;
  claimed_not_contains?: InputMaybe<Scalars['String']>;
  claimed_not_contains_nocase?: InputMaybe<Scalars['String']>;
  claimed_starts_with?: InputMaybe<Scalars['String']>;
  claimed_starts_with_nocase?: InputMaybe<Scalars['String']>;
  claimed_not_starts_with?: InputMaybe<Scalars['String']>;
  claimed_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  claimed_ends_with?: InputMaybe<Scalars['String']>;
  claimed_ends_with_nocase?: InputMaybe<Scalars['String']>;
  claimed_not_ends_with?: InputMaybe<Scalars['String']>;
  claimed_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  announcement?: InputMaybe<Scalars['String']>;
  announcement_not?: InputMaybe<Scalars['String']>;
  announcement_gt?: InputMaybe<Scalars['String']>;
  announcement_lt?: InputMaybe<Scalars['String']>;
  announcement_gte?: InputMaybe<Scalars['String']>;
  announcement_lte?: InputMaybe<Scalars['String']>;
  announcement_in?: InputMaybe<Array<Scalars['String']>>;
  announcement_not_in?: InputMaybe<Array<Scalars['String']>>;
  announcement_contains?: InputMaybe<Scalars['String']>;
  announcement_contains_nocase?: InputMaybe<Scalars['String']>;
  announcement_not_contains?: InputMaybe<Scalars['String']>;
  announcement_not_contains_nocase?: InputMaybe<Scalars['String']>;
  announcement_starts_with?: InputMaybe<Scalars['String']>;
  announcement_starts_with_nocase?: InputMaybe<Scalars['String']>;
  announcement_not_starts_with?: InputMaybe<Scalars['String']>;
  announcement_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  announcement_ends_with?: InputMaybe<Scalars['String']>;
  announcement_ends_with_nocase?: InputMaybe<Scalars['String']>;
  announcement_not_ends_with?: InputMaybe<Scalars['String']>;
  announcement_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  metadata?: InputMaybe<Scalars['String']>;
  metadata_not?: InputMaybe<Scalars['String']>;
  metadata_gt?: InputMaybe<Scalars['String']>;
  metadata_lt?: InputMaybe<Scalars['String']>;
  metadata_gte?: InputMaybe<Scalars['String']>;
  metadata_lte?: InputMaybe<Scalars['String']>;
  metadata_in?: InputMaybe<Array<Scalars['String']>>;
  metadata_not_in?: InputMaybe<Array<Scalars['String']>>;
  metadata_contains?: InputMaybe<Scalars['String']>;
  metadata_contains_nocase?: InputMaybe<Scalars['String']>;
  metadata_not_contains?: InputMaybe<Scalars['String']>;
  metadata_not_contains_nocase?: InputMaybe<Scalars['String']>;
  metadata_starts_with?: InputMaybe<Scalars['String']>;
  metadata_starts_with_nocase?: InputMaybe<Scalars['String']>;
  metadata_not_starts_with?: InputMaybe<Scalars['String']>;
  metadata_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  metadata_ends_with?: InputMaybe<Scalars['String']>;
  metadata_ends_with_nocase?: InputMaybe<Scalars['String']>;
  metadata_not_ends_with?: InputMaybe<Scalars['String']>;
  metadata_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type CommonGoodEventRecord_orderBy =
  | 'id'
  | 'commonGood'
  | 'txHash'
  | 'timestamp'
  | 'created'
  | 'pledged'
  | 'withdrew'
  | 'verdict'
  | 'fundRaisingTimedOut'
  | 'judgementTimedOut'
  | 'claimed'
  | 'announcement'
  | 'metadata';

export type CommonGoodRecord = {
  id: Scalars['ID'];
  contractAddress: Scalars['Bytes'];
  initializerAddress: Scalars['Bytes'];
  operatorAddress: Scalars['Bytes'];
  judge: EoaRecord;
  metadataCID: Scalars['Bytes'];
  metadataContents: Scalars['String'];
  minPledgeAmount: Scalars['BigInt'];
  fundingDueAt: Scalars['BigInt'];
  verdictDueAt: Scalars['BigInt'];
  pledgeTokenAddress: Scalars['Bytes'];
  factory: FactoryRecord;
  createdAt: Scalars['BigInt'];
  state: CommonGoodRecordState;
  raisedAmount: Scalars['BigInt'];
  withdrawnAmount: Scalars['BigInt'];
  balance: Scalars['BigInt'];
  pledges: Array<PledgeRecord>;
  pledgerCount: Scalars['Int'];
  withdrawnPledgerCount: Scalars['Int'];
  createdEvent: CommonGoodCreatedEvent;
  pledgeWithdrawEvents: Array<PledgeWithdrawnEvent>;
  pledgeEvents: Array<PledgeEvent>;
  verdictEvent?: Maybe<VerdictEvent>;
  fundRaisingTimedOutEvent?: Maybe<FundRaisingTimedOutEvent>;
  judgementTimedOutEvent?: Maybe<JudgeEvaluationTimedOutEvent>;
  claimedEvent?: Maybe<FundsClaimedEvent>;
  events: Array<CommonGoodEventRecord>;
  winner?: Maybe<Scalars['Bytes']>;
  lastUpdateTime: Scalars['BigInt'];
};


export type CommonGoodRecordpledgesArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeRecord_filter>;
};


export type CommonGoodRecordpledgeWithdrawEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeWithdrawnEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeWithdrawnEvent_filter>;
};


export type CommonGoodRecordpledgeEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEvent_filter>;
};


export type CommonGoodRecordeventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodEventRecord_filter>;
};

export type CommonGoodRecordState =
  | 'FUND_RAISING'
  | 'FUND_RAISING_TIMED_OUT'
  | 'JUDGE_EVALUATION'
  | 'JUDGE_EVALUATION_TIMED_OUT'
  | 'JUDGE_DENIED'
  | 'JUDGE_APPROVED'
  | 'FUNDS_CLAIMED';

export type CommonGoodRecord_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  contractAddress?: InputMaybe<Scalars['Bytes']>;
  contractAddress_not?: InputMaybe<Scalars['Bytes']>;
  contractAddress_in?: InputMaybe<Array<Scalars['Bytes']>>;
  contractAddress_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  contractAddress_contains?: InputMaybe<Scalars['Bytes']>;
  contractAddress_not_contains?: InputMaybe<Scalars['Bytes']>;
  initializerAddress?: InputMaybe<Scalars['Bytes']>;
  initializerAddress_not?: InputMaybe<Scalars['Bytes']>;
  initializerAddress_in?: InputMaybe<Array<Scalars['Bytes']>>;
  initializerAddress_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  initializerAddress_contains?: InputMaybe<Scalars['Bytes']>;
  initializerAddress_not_contains?: InputMaybe<Scalars['Bytes']>;
  operatorAddress?: InputMaybe<Scalars['Bytes']>;
  operatorAddress_not?: InputMaybe<Scalars['Bytes']>;
  operatorAddress_in?: InputMaybe<Array<Scalars['Bytes']>>;
  operatorAddress_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  operatorAddress_contains?: InputMaybe<Scalars['Bytes']>;
  operatorAddress_not_contains?: InputMaybe<Scalars['Bytes']>;
  judge?: InputMaybe<Scalars['String']>;
  judge_not?: InputMaybe<Scalars['String']>;
  judge_gt?: InputMaybe<Scalars['String']>;
  judge_lt?: InputMaybe<Scalars['String']>;
  judge_gte?: InputMaybe<Scalars['String']>;
  judge_lte?: InputMaybe<Scalars['String']>;
  judge_in?: InputMaybe<Array<Scalars['String']>>;
  judge_not_in?: InputMaybe<Array<Scalars['String']>>;
  judge_contains?: InputMaybe<Scalars['String']>;
  judge_contains_nocase?: InputMaybe<Scalars['String']>;
  judge_not_contains?: InputMaybe<Scalars['String']>;
  judge_not_contains_nocase?: InputMaybe<Scalars['String']>;
  judge_starts_with?: InputMaybe<Scalars['String']>;
  judge_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judge_not_starts_with?: InputMaybe<Scalars['String']>;
  judge_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judge_ends_with?: InputMaybe<Scalars['String']>;
  judge_ends_with_nocase?: InputMaybe<Scalars['String']>;
  judge_not_ends_with?: InputMaybe<Scalars['String']>;
  judge_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  metadataCID?: InputMaybe<Scalars['Bytes']>;
  metadataCID_not?: InputMaybe<Scalars['Bytes']>;
  metadataCID_in?: InputMaybe<Array<Scalars['Bytes']>>;
  metadataCID_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  metadataCID_contains?: InputMaybe<Scalars['Bytes']>;
  metadataCID_not_contains?: InputMaybe<Scalars['Bytes']>;
  metadataContents?: InputMaybe<Scalars['String']>;
  metadataContents_not?: InputMaybe<Scalars['String']>;
  metadataContents_gt?: InputMaybe<Scalars['String']>;
  metadataContents_lt?: InputMaybe<Scalars['String']>;
  metadataContents_gte?: InputMaybe<Scalars['String']>;
  metadataContents_lte?: InputMaybe<Scalars['String']>;
  metadataContents_in?: InputMaybe<Array<Scalars['String']>>;
  metadataContents_not_in?: InputMaybe<Array<Scalars['String']>>;
  metadataContents_contains?: InputMaybe<Scalars['String']>;
  metadataContents_contains_nocase?: InputMaybe<Scalars['String']>;
  metadataContents_not_contains?: InputMaybe<Scalars['String']>;
  metadataContents_not_contains_nocase?: InputMaybe<Scalars['String']>;
  metadataContents_starts_with?: InputMaybe<Scalars['String']>;
  metadataContents_starts_with_nocase?: InputMaybe<Scalars['String']>;
  metadataContents_not_starts_with?: InputMaybe<Scalars['String']>;
  metadataContents_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  metadataContents_ends_with?: InputMaybe<Scalars['String']>;
  metadataContents_ends_with_nocase?: InputMaybe<Scalars['String']>;
  metadataContents_not_ends_with?: InputMaybe<Scalars['String']>;
  metadataContents_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  minPledgeAmount?: InputMaybe<Scalars['BigInt']>;
  minPledgeAmount_not?: InputMaybe<Scalars['BigInt']>;
  minPledgeAmount_gt?: InputMaybe<Scalars['BigInt']>;
  minPledgeAmount_lt?: InputMaybe<Scalars['BigInt']>;
  minPledgeAmount_gte?: InputMaybe<Scalars['BigInt']>;
  minPledgeAmount_lte?: InputMaybe<Scalars['BigInt']>;
  minPledgeAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  minPledgeAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  fundingDueAt?: InputMaybe<Scalars['BigInt']>;
  fundingDueAt_not?: InputMaybe<Scalars['BigInt']>;
  fundingDueAt_gt?: InputMaybe<Scalars['BigInt']>;
  fundingDueAt_lt?: InputMaybe<Scalars['BigInt']>;
  fundingDueAt_gte?: InputMaybe<Scalars['BigInt']>;
  fundingDueAt_lte?: InputMaybe<Scalars['BigInt']>;
  fundingDueAt_in?: InputMaybe<Array<Scalars['BigInt']>>;
  fundingDueAt_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  verdictDueAt?: InputMaybe<Scalars['BigInt']>;
  verdictDueAt_not?: InputMaybe<Scalars['BigInt']>;
  verdictDueAt_gt?: InputMaybe<Scalars['BigInt']>;
  verdictDueAt_lt?: InputMaybe<Scalars['BigInt']>;
  verdictDueAt_gte?: InputMaybe<Scalars['BigInt']>;
  verdictDueAt_lte?: InputMaybe<Scalars['BigInt']>;
  verdictDueAt_in?: InputMaybe<Array<Scalars['BigInt']>>;
  verdictDueAt_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeTokenAddress?: InputMaybe<Scalars['Bytes']>;
  pledgeTokenAddress_not?: InputMaybe<Scalars['Bytes']>;
  pledgeTokenAddress_in?: InputMaybe<Array<Scalars['Bytes']>>;
  pledgeTokenAddress_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  pledgeTokenAddress_contains?: InputMaybe<Scalars['Bytes']>;
  pledgeTokenAddress_not_contains?: InputMaybe<Scalars['Bytes']>;
  factory?: InputMaybe<Scalars['String']>;
  factory_not?: InputMaybe<Scalars['String']>;
  factory_gt?: InputMaybe<Scalars['String']>;
  factory_lt?: InputMaybe<Scalars['String']>;
  factory_gte?: InputMaybe<Scalars['String']>;
  factory_lte?: InputMaybe<Scalars['String']>;
  factory_in?: InputMaybe<Array<Scalars['String']>>;
  factory_not_in?: InputMaybe<Array<Scalars['String']>>;
  factory_contains?: InputMaybe<Scalars['String']>;
  factory_contains_nocase?: InputMaybe<Scalars['String']>;
  factory_not_contains?: InputMaybe<Scalars['String']>;
  factory_not_contains_nocase?: InputMaybe<Scalars['String']>;
  factory_starts_with?: InputMaybe<Scalars['String']>;
  factory_starts_with_nocase?: InputMaybe<Scalars['String']>;
  factory_not_starts_with?: InputMaybe<Scalars['String']>;
  factory_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  factory_ends_with?: InputMaybe<Scalars['String']>;
  factory_ends_with_nocase?: InputMaybe<Scalars['String']>;
  factory_not_ends_with?: InputMaybe<Scalars['String']>;
  factory_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  createdAt?: InputMaybe<Scalars['BigInt']>;
  createdAt_not?: InputMaybe<Scalars['BigInt']>;
  createdAt_gt?: InputMaybe<Scalars['BigInt']>;
  createdAt_lt?: InputMaybe<Scalars['BigInt']>;
  createdAt_gte?: InputMaybe<Scalars['BigInt']>;
  createdAt_lte?: InputMaybe<Scalars['BigInt']>;
  createdAt_in?: InputMaybe<Array<Scalars['BigInt']>>;
  createdAt_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  state?: InputMaybe<CommonGoodRecordState>;
  state_not?: InputMaybe<CommonGoodRecordState>;
  state_in?: InputMaybe<Array<CommonGoodRecordState>>;
  state_not_in?: InputMaybe<Array<CommonGoodRecordState>>;
  raisedAmount?: InputMaybe<Scalars['BigInt']>;
  raisedAmount_not?: InputMaybe<Scalars['BigInt']>;
  raisedAmount_gt?: InputMaybe<Scalars['BigInt']>;
  raisedAmount_lt?: InputMaybe<Scalars['BigInt']>;
  raisedAmount_gte?: InputMaybe<Scalars['BigInt']>;
  raisedAmount_lte?: InputMaybe<Scalars['BigInt']>;
  raisedAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  raisedAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  withdrawnAmount?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_not?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_gt?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_lt?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_gte?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_lte?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  withdrawnAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  balance?: InputMaybe<Scalars['BigInt']>;
  balance_not?: InputMaybe<Scalars['BigInt']>;
  balance_gt?: InputMaybe<Scalars['BigInt']>;
  balance_lt?: InputMaybe<Scalars['BigInt']>;
  balance_gte?: InputMaybe<Scalars['BigInt']>;
  balance_lte?: InputMaybe<Scalars['BigInt']>;
  balance_in?: InputMaybe<Array<Scalars['BigInt']>>;
  balance_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgerCount?: InputMaybe<Scalars['Int']>;
  pledgerCount_not?: InputMaybe<Scalars['Int']>;
  pledgerCount_gt?: InputMaybe<Scalars['Int']>;
  pledgerCount_lt?: InputMaybe<Scalars['Int']>;
  pledgerCount_gte?: InputMaybe<Scalars['Int']>;
  pledgerCount_lte?: InputMaybe<Scalars['Int']>;
  pledgerCount_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgerCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrawnPledgerCount?: InputMaybe<Scalars['Int']>;
  withdrawnPledgerCount_not?: InputMaybe<Scalars['Int']>;
  withdrawnPledgerCount_gt?: InputMaybe<Scalars['Int']>;
  withdrawnPledgerCount_lt?: InputMaybe<Scalars['Int']>;
  withdrawnPledgerCount_gte?: InputMaybe<Scalars['Int']>;
  withdrawnPledgerCount_lte?: InputMaybe<Scalars['Int']>;
  withdrawnPledgerCount_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrawnPledgerCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  winner?: InputMaybe<Scalars['Bytes']>;
  winner_not?: InputMaybe<Scalars['Bytes']>;
  winner_in?: InputMaybe<Array<Scalars['Bytes']>>;
  winner_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  winner_contains?: InputMaybe<Scalars['Bytes']>;
  winner_not_contains?: InputMaybe<Scalars['Bytes']>;
  lastUpdateTime?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_not?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_gt?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_lt?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_gte?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_lte?: InputMaybe<Scalars['BigInt']>;
  lastUpdateTime_in?: InputMaybe<Array<Scalars['BigInt']>>;
  lastUpdateTime_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type CommonGoodRecord_orderBy =
  | 'id'
  | 'contractAddress'
  | 'initializerAddress'
  | 'operatorAddress'
  | 'judge'
  | 'metadataCID'
  | 'metadataContents'
  | 'minPledgeAmount'
  | 'fundingDueAt'
  | 'verdictDueAt'
  | 'pledgeTokenAddress'
  | 'factory'
  | 'createdAt'
  | 'state'
  | 'raisedAmount'
  | 'withdrawnAmount'
  | 'balance'
  | 'pledges'
  | 'pledgerCount'
  | 'withdrawnPledgerCount'
  | 'createdEvent'
  | 'pledgeWithdrawEvents'
  | 'pledgeEvents'
  | 'verdictEvent'
  | 'fundRaisingTimedOutEvent'
  | 'judgementTimedOutEvent'
  | 'claimedEvent'
  | 'events'
  | 'winner'
  | 'lastUpdateTime';

export type EoaEventRecord = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  by: EoaRecord;
  timestamp: Scalars['BigInt'];
  created?: Maybe<CommonGoodCreatedEvent>;
  pledged?: Maybe<PledgeEvent>;
  withdrew?: Maybe<PledgeWithdrawnEvent>;
  verdict?: Maybe<VerdictEvent>;
  claimed?: Maybe<FundsClaimedEvent>;
  judgeMissedVerdict?: Maybe<JudgeEvaluationTimedOutEvent>;
  operatorMissedFundraising?: Maybe<FundRaisingTimedOutEvent>;
  updated?: Maybe<MetadataUpdatedEvent>;
  announced?: Maybe<AnnouncementEvent>;
};

export type EoaEventRecord_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  created?: InputMaybe<Scalars['String']>;
  created_not?: InputMaybe<Scalars['String']>;
  created_gt?: InputMaybe<Scalars['String']>;
  created_lt?: InputMaybe<Scalars['String']>;
  created_gte?: InputMaybe<Scalars['String']>;
  created_lte?: InputMaybe<Scalars['String']>;
  created_in?: InputMaybe<Array<Scalars['String']>>;
  created_not_in?: InputMaybe<Array<Scalars['String']>>;
  created_contains?: InputMaybe<Scalars['String']>;
  created_contains_nocase?: InputMaybe<Scalars['String']>;
  created_not_contains?: InputMaybe<Scalars['String']>;
  created_not_contains_nocase?: InputMaybe<Scalars['String']>;
  created_starts_with?: InputMaybe<Scalars['String']>;
  created_starts_with_nocase?: InputMaybe<Scalars['String']>;
  created_not_starts_with?: InputMaybe<Scalars['String']>;
  created_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  created_ends_with?: InputMaybe<Scalars['String']>;
  created_ends_with_nocase?: InputMaybe<Scalars['String']>;
  created_not_ends_with?: InputMaybe<Scalars['String']>;
  created_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledged?: InputMaybe<Scalars['String']>;
  pledged_not?: InputMaybe<Scalars['String']>;
  pledged_gt?: InputMaybe<Scalars['String']>;
  pledged_lt?: InputMaybe<Scalars['String']>;
  pledged_gte?: InputMaybe<Scalars['String']>;
  pledged_lte?: InputMaybe<Scalars['String']>;
  pledged_in?: InputMaybe<Array<Scalars['String']>>;
  pledged_not_in?: InputMaybe<Array<Scalars['String']>>;
  pledged_contains?: InputMaybe<Scalars['String']>;
  pledged_contains_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_contains?: InputMaybe<Scalars['String']>;
  pledged_not_contains_nocase?: InputMaybe<Scalars['String']>;
  pledged_starts_with?: InputMaybe<Scalars['String']>;
  pledged_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_starts_with?: InputMaybe<Scalars['String']>;
  pledged_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_ends_with?: InputMaybe<Scalars['String']>;
  pledged_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_ends_with?: InputMaybe<Scalars['String']>;
  pledged_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew?: InputMaybe<Scalars['String']>;
  withdrew_not?: InputMaybe<Scalars['String']>;
  withdrew_gt?: InputMaybe<Scalars['String']>;
  withdrew_lt?: InputMaybe<Scalars['String']>;
  withdrew_gte?: InputMaybe<Scalars['String']>;
  withdrew_lte?: InputMaybe<Scalars['String']>;
  withdrew_in?: InputMaybe<Array<Scalars['String']>>;
  withdrew_not_in?: InputMaybe<Array<Scalars['String']>>;
  withdrew_contains?: InputMaybe<Scalars['String']>;
  withdrew_contains_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_contains?: InputMaybe<Scalars['String']>;
  withdrew_not_contains_nocase?: InputMaybe<Scalars['String']>;
  withdrew_starts_with?: InputMaybe<Scalars['String']>;
  withdrew_starts_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_starts_with?: InputMaybe<Scalars['String']>;
  withdrew_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_ends_with?: InputMaybe<Scalars['String']>;
  withdrew_ends_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_ends_with?: InputMaybe<Scalars['String']>;
  withdrew_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  verdict?: InputMaybe<Scalars['String']>;
  verdict_not?: InputMaybe<Scalars['String']>;
  verdict_gt?: InputMaybe<Scalars['String']>;
  verdict_lt?: InputMaybe<Scalars['String']>;
  verdict_gte?: InputMaybe<Scalars['String']>;
  verdict_lte?: InputMaybe<Scalars['String']>;
  verdict_in?: InputMaybe<Array<Scalars['String']>>;
  verdict_not_in?: InputMaybe<Array<Scalars['String']>>;
  verdict_contains?: InputMaybe<Scalars['String']>;
  verdict_contains_nocase?: InputMaybe<Scalars['String']>;
  verdict_not_contains?: InputMaybe<Scalars['String']>;
  verdict_not_contains_nocase?: InputMaybe<Scalars['String']>;
  verdict_starts_with?: InputMaybe<Scalars['String']>;
  verdict_starts_with_nocase?: InputMaybe<Scalars['String']>;
  verdict_not_starts_with?: InputMaybe<Scalars['String']>;
  verdict_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  verdict_ends_with?: InputMaybe<Scalars['String']>;
  verdict_ends_with_nocase?: InputMaybe<Scalars['String']>;
  verdict_not_ends_with?: InputMaybe<Scalars['String']>;
  verdict_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  claimed?: InputMaybe<Scalars['String']>;
  claimed_not?: InputMaybe<Scalars['String']>;
  claimed_gt?: InputMaybe<Scalars['String']>;
  claimed_lt?: InputMaybe<Scalars['String']>;
  claimed_gte?: InputMaybe<Scalars['String']>;
  claimed_lte?: InputMaybe<Scalars['String']>;
  claimed_in?: InputMaybe<Array<Scalars['String']>>;
  claimed_not_in?: InputMaybe<Array<Scalars['String']>>;
  claimed_contains?: InputMaybe<Scalars['String']>;
  claimed_contains_nocase?: InputMaybe<Scalars['String']>;
  claimed_not_contains?: InputMaybe<Scalars['String']>;
  claimed_not_contains_nocase?: InputMaybe<Scalars['String']>;
  claimed_starts_with?: InputMaybe<Scalars['String']>;
  claimed_starts_with_nocase?: InputMaybe<Scalars['String']>;
  claimed_not_starts_with?: InputMaybe<Scalars['String']>;
  claimed_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  claimed_ends_with?: InputMaybe<Scalars['String']>;
  claimed_ends_with_nocase?: InputMaybe<Scalars['String']>;
  claimed_not_ends_with?: InputMaybe<Scalars['String']>;
  claimed_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_not?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_gt?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_lt?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_gte?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_lte?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_in?: InputMaybe<Array<Scalars['String']>>;
  judgeMissedVerdict_not_in?: InputMaybe<Array<Scalars['String']>>;
  judgeMissedVerdict_contains?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_contains_nocase?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_not_contains?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_not_contains_nocase?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_starts_with?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_not_starts_with?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_ends_with?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_ends_with_nocase?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_not_ends_with?: InputMaybe<Scalars['String']>;
  judgeMissedVerdict_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_not?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_gt?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_lt?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_gte?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_lte?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_in?: InputMaybe<Array<Scalars['String']>>;
  operatorMissedFundraising_not_in?: InputMaybe<Array<Scalars['String']>>;
  operatorMissedFundraising_contains?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_contains_nocase?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_not_contains?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_not_contains_nocase?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_starts_with?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_starts_with_nocase?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_not_starts_with?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_ends_with?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_ends_with_nocase?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_not_ends_with?: InputMaybe<Scalars['String']>;
  operatorMissedFundraising_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  updated?: InputMaybe<Scalars['String']>;
  updated_not?: InputMaybe<Scalars['String']>;
  updated_gt?: InputMaybe<Scalars['String']>;
  updated_lt?: InputMaybe<Scalars['String']>;
  updated_gte?: InputMaybe<Scalars['String']>;
  updated_lte?: InputMaybe<Scalars['String']>;
  updated_in?: InputMaybe<Array<Scalars['String']>>;
  updated_not_in?: InputMaybe<Array<Scalars['String']>>;
  updated_contains?: InputMaybe<Scalars['String']>;
  updated_contains_nocase?: InputMaybe<Scalars['String']>;
  updated_not_contains?: InputMaybe<Scalars['String']>;
  updated_not_contains_nocase?: InputMaybe<Scalars['String']>;
  updated_starts_with?: InputMaybe<Scalars['String']>;
  updated_starts_with_nocase?: InputMaybe<Scalars['String']>;
  updated_not_starts_with?: InputMaybe<Scalars['String']>;
  updated_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  updated_ends_with?: InputMaybe<Scalars['String']>;
  updated_ends_with_nocase?: InputMaybe<Scalars['String']>;
  updated_not_ends_with?: InputMaybe<Scalars['String']>;
  updated_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  announced?: InputMaybe<Scalars['String']>;
  announced_not?: InputMaybe<Scalars['String']>;
  announced_gt?: InputMaybe<Scalars['String']>;
  announced_lt?: InputMaybe<Scalars['String']>;
  announced_gte?: InputMaybe<Scalars['String']>;
  announced_lte?: InputMaybe<Scalars['String']>;
  announced_in?: InputMaybe<Array<Scalars['String']>>;
  announced_not_in?: InputMaybe<Array<Scalars['String']>>;
  announced_contains?: InputMaybe<Scalars['String']>;
  announced_contains_nocase?: InputMaybe<Scalars['String']>;
  announced_not_contains?: InputMaybe<Scalars['String']>;
  announced_not_contains_nocase?: InputMaybe<Scalars['String']>;
  announced_starts_with?: InputMaybe<Scalars['String']>;
  announced_starts_with_nocase?: InputMaybe<Scalars['String']>;
  announced_not_starts_with?: InputMaybe<Scalars['String']>;
  announced_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  announced_ends_with?: InputMaybe<Scalars['String']>;
  announced_ends_with_nocase?: InputMaybe<Scalars['String']>;
  announced_not_ends_with?: InputMaybe<Scalars['String']>;
  announced_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type EoaEventRecord_orderBy =
  | 'id'
  | 'txHash'
  | 'by'
  | 'timestamp'
  | 'created'
  | 'pledged'
  | 'withdrew'
  | 'verdict'
  | 'claimed'
  | 'judgeMissedVerdict'
  | 'operatorMissedFundraising'
  | 'updated'
  | 'announced';

export type EoaRecord = {
  id: Scalars['ID'];
  createdAt: Scalars['BigInt'];
  updatedAt: Scalars['BigInt'];
  pledgeCount: Scalars['Int'];
  withdrawCount: Scalars['Int'];
  pledgeBestowed: Scalars['BigInt'];
  pledgeWithdrew: Scalars['BigInt'];
  claimedTotal: Scalars['BigInt'];
  createdCount: Scalars['Int'];
  pledgedCount: Scalars['Int'];
  withdrewCount: Scalars['Int'];
  verdictCount: Scalars['Int'];
  claimedCount: Scalars['Int'];
  judgeMissedVerdictCount: Scalars['Int'];
  operatorMissedFundraisingCount: Scalars['Int'];
  updatesCount: Scalars['Int'];
  announcementCount: Scalars['Int'];
  pledges: Array<PledgeRecord>;
  createdEvents: Array<CommonGoodCreatedEvent>;
  pledgedEvents: Array<PledgeEvent>;
  withdrewEvents: Array<PledgeWithdrawnEvent>;
  verdictEvents: Array<VerdictEvent>;
  claimedEvents: Array<FundsClaimedEvent>;
  judgeMissedVerdictEvents: Array<JudgeEvaluationTimedOutEvent>;
  operatorMissedFundraisingEvents: Array<FundRaisingTimedOutEvent>;
  updatesEvents: Array<MetadataUpdatedEvent>;
  announcementEvents?: Maybe<AnnouncementEvent>;
  events: Array<EoaEventRecord>;
};


export type EoaRecordpledgesArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeRecord_filter>;
};


export type EoaRecordcreatedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodCreatedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodCreatedEvent_filter>;
};


export type EoaRecordpledgedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEvent_filter>;
};


export type EoaRecordwithdrewEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeWithdrawnEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeWithdrawnEvent_filter>;
};


export type EoaRecordverdictEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<VerdictEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<VerdictEvent_filter>;
};


export type EoaRecordclaimedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FundsClaimedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FundsClaimedEvent_filter>;
};


export type EoaRecordjudgeMissedVerdictEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<JudgeEvaluationTimedOutEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<JudgeEvaluationTimedOutEvent_filter>;
};


export type EoaRecordoperatorMissedFundraisingEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FundRaisingTimedOutEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FundRaisingTimedOutEvent_filter>;
};


export type EoaRecordupdatesEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<MetadataUpdatedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<MetadataUpdatedEvent_filter>;
};


export type EoaRecordeventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<EoaEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<EoaEventRecord_filter>;
};

export type EoaRecord_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  createdAt?: InputMaybe<Scalars['BigInt']>;
  createdAt_not?: InputMaybe<Scalars['BigInt']>;
  createdAt_gt?: InputMaybe<Scalars['BigInt']>;
  createdAt_lt?: InputMaybe<Scalars['BigInt']>;
  createdAt_gte?: InputMaybe<Scalars['BigInt']>;
  createdAt_lte?: InputMaybe<Scalars['BigInt']>;
  createdAt_in?: InputMaybe<Array<Scalars['BigInt']>>;
  createdAt_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  updatedAt?: InputMaybe<Scalars['BigInt']>;
  updatedAt_not?: InputMaybe<Scalars['BigInt']>;
  updatedAt_gt?: InputMaybe<Scalars['BigInt']>;
  updatedAt_lt?: InputMaybe<Scalars['BigInt']>;
  updatedAt_gte?: InputMaybe<Scalars['BigInt']>;
  updatedAt_lte?: InputMaybe<Scalars['BigInt']>;
  updatedAt_in?: InputMaybe<Array<Scalars['BigInt']>>;
  updatedAt_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeCount?: InputMaybe<Scalars['Int']>;
  pledgeCount_not?: InputMaybe<Scalars['Int']>;
  pledgeCount_gt?: InputMaybe<Scalars['Int']>;
  pledgeCount_lt?: InputMaybe<Scalars['Int']>;
  pledgeCount_gte?: InputMaybe<Scalars['Int']>;
  pledgeCount_lte?: InputMaybe<Scalars['Int']>;
  pledgeCount_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgeCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrawCount?: InputMaybe<Scalars['Int']>;
  withdrawCount_not?: InputMaybe<Scalars['Int']>;
  withdrawCount_gt?: InputMaybe<Scalars['Int']>;
  withdrawCount_lt?: InputMaybe<Scalars['Int']>;
  withdrawCount_gte?: InputMaybe<Scalars['Int']>;
  withdrawCount_lte?: InputMaybe<Scalars['Int']>;
  withdrawCount_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrawCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgeBestowed?: InputMaybe<Scalars['BigInt']>;
  pledgeBestowed_not?: InputMaybe<Scalars['BigInt']>;
  pledgeBestowed_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeBestowed_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeBestowed_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeBestowed_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeBestowed_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeBestowed_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeWithdrew?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrew_not?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrew_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrew_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrew_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrew_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrew_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeWithdrew_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  claimedTotal?: InputMaybe<Scalars['BigInt']>;
  claimedTotal_not?: InputMaybe<Scalars['BigInt']>;
  claimedTotal_gt?: InputMaybe<Scalars['BigInt']>;
  claimedTotal_lt?: InputMaybe<Scalars['BigInt']>;
  claimedTotal_gte?: InputMaybe<Scalars['BigInt']>;
  claimedTotal_lte?: InputMaybe<Scalars['BigInt']>;
  claimedTotal_in?: InputMaybe<Array<Scalars['BigInt']>>;
  claimedTotal_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  createdCount?: InputMaybe<Scalars['Int']>;
  createdCount_not?: InputMaybe<Scalars['Int']>;
  createdCount_gt?: InputMaybe<Scalars['Int']>;
  createdCount_lt?: InputMaybe<Scalars['Int']>;
  createdCount_gte?: InputMaybe<Scalars['Int']>;
  createdCount_lte?: InputMaybe<Scalars['Int']>;
  createdCount_in?: InputMaybe<Array<Scalars['Int']>>;
  createdCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgedCount?: InputMaybe<Scalars['Int']>;
  pledgedCount_not?: InputMaybe<Scalars['Int']>;
  pledgedCount_gt?: InputMaybe<Scalars['Int']>;
  pledgedCount_lt?: InputMaybe<Scalars['Int']>;
  pledgedCount_gte?: InputMaybe<Scalars['Int']>;
  pledgedCount_lte?: InputMaybe<Scalars['Int']>;
  pledgedCount_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgedCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrewCount?: InputMaybe<Scalars['Int']>;
  withdrewCount_not?: InputMaybe<Scalars['Int']>;
  withdrewCount_gt?: InputMaybe<Scalars['Int']>;
  withdrewCount_lt?: InputMaybe<Scalars['Int']>;
  withdrewCount_gte?: InputMaybe<Scalars['Int']>;
  withdrewCount_lte?: InputMaybe<Scalars['Int']>;
  withdrewCount_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrewCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  verdictCount?: InputMaybe<Scalars['Int']>;
  verdictCount_not?: InputMaybe<Scalars['Int']>;
  verdictCount_gt?: InputMaybe<Scalars['Int']>;
  verdictCount_lt?: InputMaybe<Scalars['Int']>;
  verdictCount_gte?: InputMaybe<Scalars['Int']>;
  verdictCount_lte?: InputMaybe<Scalars['Int']>;
  verdictCount_in?: InputMaybe<Array<Scalars['Int']>>;
  verdictCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  claimedCount?: InputMaybe<Scalars['Int']>;
  claimedCount_not?: InputMaybe<Scalars['Int']>;
  claimedCount_gt?: InputMaybe<Scalars['Int']>;
  claimedCount_lt?: InputMaybe<Scalars['Int']>;
  claimedCount_gte?: InputMaybe<Scalars['Int']>;
  claimedCount_lte?: InputMaybe<Scalars['Int']>;
  claimedCount_in?: InputMaybe<Array<Scalars['Int']>>;
  claimedCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  judgeMissedVerdictCount?: InputMaybe<Scalars['Int']>;
  judgeMissedVerdictCount_not?: InputMaybe<Scalars['Int']>;
  judgeMissedVerdictCount_gt?: InputMaybe<Scalars['Int']>;
  judgeMissedVerdictCount_lt?: InputMaybe<Scalars['Int']>;
  judgeMissedVerdictCount_gte?: InputMaybe<Scalars['Int']>;
  judgeMissedVerdictCount_lte?: InputMaybe<Scalars['Int']>;
  judgeMissedVerdictCount_in?: InputMaybe<Array<Scalars['Int']>>;
  judgeMissedVerdictCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  operatorMissedFundraisingCount?: InputMaybe<Scalars['Int']>;
  operatorMissedFundraisingCount_not?: InputMaybe<Scalars['Int']>;
  operatorMissedFundraisingCount_gt?: InputMaybe<Scalars['Int']>;
  operatorMissedFundraisingCount_lt?: InputMaybe<Scalars['Int']>;
  operatorMissedFundraisingCount_gte?: InputMaybe<Scalars['Int']>;
  operatorMissedFundraisingCount_lte?: InputMaybe<Scalars['Int']>;
  operatorMissedFundraisingCount_in?: InputMaybe<Array<Scalars['Int']>>;
  operatorMissedFundraisingCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  updatesCount?: InputMaybe<Scalars['Int']>;
  updatesCount_not?: InputMaybe<Scalars['Int']>;
  updatesCount_gt?: InputMaybe<Scalars['Int']>;
  updatesCount_lt?: InputMaybe<Scalars['Int']>;
  updatesCount_gte?: InputMaybe<Scalars['Int']>;
  updatesCount_lte?: InputMaybe<Scalars['Int']>;
  updatesCount_in?: InputMaybe<Array<Scalars['Int']>>;
  updatesCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  announcementCount?: InputMaybe<Scalars['Int']>;
  announcementCount_not?: InputMaybe<Scalars['Int']>;
  announcementCount_gt?: InputMaybe<Scalars['Int']>;
  announcementCount_lt?: InputMaybe<Scalars['Int']>;
  announcementCount_gte?: InputMaybe<Scalars['Int']>;
  announcementCount_lte?: InputMaybe<Scalars['Int']>;
  announcementCount_in?: InputMaybe<Array<Scalars['Int']>>;
  announcementCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type EoaRecord_orderBy =
  | 'id'
  | 'createdAt'
  | 'updatedAt'
  | 'pledgeCount'
  | 'withdrawCount'
  | 'pledgeBestowed'
  | 'pledgeWithdrew'
  | 'claimedTotal'
  | 'createdCount'
  | 'pledgedCount'
  | 'withdrewCount'
  | 'verdictCount'
  | 'claimedCount'
  | 'judgeMissedVerdictCount'
  | 'operatorMissedFundraisingCount'
  | 'updatesCount'
  | 'announcementCount'
  | 'pledges'
  | 'createdEvents'
  | 'pledgedEvents'
  | 'withdrewEvents'
  | 'verdictEvents'
  | 'claimedEvents'
  | 'judgeMissedVerdictEvents'
  | 'operatorMissedFundraisingEvents'
  | 'updatesEvents'
  | 'announcementEvents'
  | 'events';

export type FactoryRecord = {
  id: Scalars['ID'];
  count: Scalars['BigInt'];
  commonGoods: Array<CommonGoodRecord>;
};


export type FactoryRecordcommonGoodsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodRecord_filter>;
};

export type FactoryRecord_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  count?: InputMaybe<Scalars['BigInt']>;
  count_not?: InputMaybe<Scalars['BigInt']>;
  count_gt?: InputMaybe<Scalars['BigInt']>;
  count_lt?: InputMaybe<Scalars['BigInt']>;
  count_gte?: InputMaybe<Scalars['BigInt']>;
  count_lte?: InputMaybe<Scalars['BigInt']>;
  count_in?: InputMaybe<Array<Scalars['BigInt']>>;
  count_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type FactoryRecord_orderBy =
  | 'id'
  | 'count'
  | 'commonGoods';

export type FundRaisingTimedOutEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  fundsRaised: Scalars['BigInt'];
  operator: EoaRecord;
};

export type FundRaisingTimedOutEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  fundsRaised?: InputMaybe<Scalars['BigInt']>;
  fundsRaised_not?: InputMaybe<Scalars['BigInt']>;
  fundsRaised_gt?: InputMaybe<Scalars['BigInt']>;
  fundsRaised_lt?: InputMaybe<Scalars['BigInt']>;
  fundsRaised_gte?: InputMaybe<Scalars['BigInt']>;
  fundsRaised_lte?: InputMaybe<Scalars['BigInt']>;
  fundsRaised_in?: InputMaybe<Array<Scalars['BigInt']>>;
  fundsRaised_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  operator?: InputMaybe<Scalars['String']>;
  operator_not?: InputMaybe<Scalars['String']>;
  operator_gt?: InputMaybe<Scalars['String']>;
  operator_lt?: InputMaybe<Scalars['String']>;
  operator_gte?: InputMaybe<Scalars['String']>;
  operator_lte?: InputMaybe<Scalars['String']>;
  operator_in?: InputMaybe<Array<Scalars['String']>>;
  operator_not_in?: InputMaybe<Array<Scalars['String']>>;
  operator_contains?: InputMaybe<Scalars['String']>;
  operator_contains_nocase?: InputMaybe<Scalars['String']>;
  operator_not_contains?: InputMaybe<Scalars['String']>;
  operator_not_contains_nocase?: InputMaybe<Scalars['String']>;
  operator_starts_with?: InputMaybe<Scalars['String']>;
  operator_starts_with_nocase?: InputMaybe<Scalars['String']>;
  operator_not_starts_with?: InputMaybe<Scalars['String']>;
  operator_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  operator_ends_with?: InputMaybe<Scalars['String']>;
  operator_ends_with_nocase?: InputMaybe<Scalars['String']>;
  operator_not_ends_with?: InputMaybe<Scalars['String']>;
  operator_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type FundRaisingTimedOutEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'fundsRaised'
  | 'operator';

export type FundsClaimedEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  by: EoaRecord;
  amount: Scalars['BigInt'];
};

export type FundsClaimedEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  amount?: InputMaybe<Scalars['BigInt']>;
  amount_not?: InputMaybe<Scalars['BigInt']>;
  amount_gt?: InputMaybe<Scalars['BigInt']>;
  amount_lt?: InputMaybe<Scalars['BigInt']>;
  amount_gte?: InputMaybe<Scalars['BigInt']>;
  amount_lte?: InputMaybe<Scalars['BigInt']>;
  amount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  amount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type FundsClaimedEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'by'
  | 'amount';

export type JudgeEvaluationTimedOutEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  judge: EoaRecord;
};

export type JudgeEvaluationTimedOutEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  judge?: InputMaybe<Scalars['String']>;
  judge_not?: InputMaybe<Scalars['String']>;
  judge_gt?: InputMaybe<Scalars['String']>;
  judge_lt?: InputMaybe<Scalars['String']>;
  judge_gte?: InputMaybe<Scalars['String']>;
  judge_lte?: InputMaybe<Scalars['String']>;
  judge_in?: InputMaybe<Array<Scalars['String']>>;
  judge_not_in?: InputMaybe<Array<Scalars['String']>>;
  judge_contains?: InputMaybe<Scalars['String']>;
  judge_contains_nocase?: InputMaybe<Scalars['String']>;
  judge_not_contains?: InputMaybe<Scalars['String']>;
  judge_not_contains_nocase?: InputMaybe<Scalars['String']>;
  judge_starts_with?: InputMaybe<Scalars['String']>;
  judge_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judge_not_starts_with?: InputMaybe<Scalars['String']>;
  judge_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  judge_ends_with?: InputMaybe<Scalars['String']>;
  judge_ends_with_nocase?: InputMaybe<Scalars['String']>;
  judge_not_ends_with?: InputMaybe<Scalars['String']>;
  judge_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type JudgeEvaluationTimedOutEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'judge';

export type MetadataUpdatedEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  CID: Scalars['Bytes'];
  contents: Scalars['String'];
  by: EoaRecord;
};

export type MetadataUpdatedEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  CID?: InputMaybe<Scalars['Bytes']>;
  CID_not?: InputMaybe<Scalars['Bytes']>;
  CID_in?: InputMaybe<Array<Scalars['Bytes']>>;
  CID_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  CID_contains?: InputMaybe<Scalars['Bytes']>;
  CID_not_contains?: InputMaybe<Scalars['Bytes']>;
  contents?: InputMaybe<Scalars['String']>;
  contents_not?: InputMaybe<Scalars['String']>;
  contents_gt?: InputMaybe<Scalars['String']>;
  contents_lt?: InputMaybe<Scalars['String']>;
  contents_gte?: InputMaybe<Scalars['String']>;
  contents_lte?: InputMaybe<Scalars['String']>;
  contents_in?: InputMaybe<Array<Scalars['String']>>;
  contents_not_in?: InputMaybe<Array<Scalars['String']>>;
  contents_contains?: InputMaybe<Scalars['String']>;
  contents_contains_nocase?: InputMaybe<Scalars['String']>;
  contents_not_contains?: InputMaybe<Scalars['String']>;
  contents_not_contains_nocase?: InputMaybe<Scalars['String']>;
  contents_starts_with?: InputMaybe<Scalars['String']>;
  contents_starts_with_nocase?: InputMaybe<Scalars['String']>;
  contents_not_starts_with?: InputMaybe<Scalars['String']>;
  contents_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  contents_ends_with?: InputMaybe<Scalars['String']>;
  contents_ends_with_nocase?: InputMaybe<Scalars['String']>;
  contents_not_ends_with?: InputMaybe<Scalars['String']>;
  contents_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type MetadataUpdatedEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'CID'
  | 'contents'
  | 'by';

/** Defines the order direction, either ascending or descending */
export type OrderDirection =
  | 'asc'
  | 'desc';

export type PledgeEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  pledge: PledgeRecord;
  comment?: Maybe<Scalars['String']>;
  amount: Scalars['BigInt'];
  by: EoaRecord;
  pledgeBalance: Scalars['BigInt'];
  pledgeRaised: Scalars['BigInt'];
  pledgeWithdrawnAmount: Scalars['BigInt'];
  pledgePledges: Scalars['Int'];
  pledgeWithdrawCount: Scalars['Int'];
  commonGoodRaised: Scalars['BigInt'];
  commonGoodBalance: Scalars['BigInt'];
  commonGoodWithdrawnAmount: Scalars['BigInt'];
  commonGoodPledgerCount: Scalars['Int'];
};

export type PledgeEventRecord = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  pledge: PledgeRecord;
  timestamp: Scalars['BigInt'];
  pledged?: Maybe<PledgeEvent>;
  withdrew?: Maybe<PledgeWithdrawnEvent>;
};

export type PledgeEventRecord_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  pledge?: InputMaybe<Scalars['String']>;
  pledge_not?: InputMaybe<Scalars['String']>;
  pledge_gt?: InputMaybe<Scalars['String']>;
  pledge_lt?: InputMaybe<Scalars['String']>;
  pledge_gte?: InputMaybe<Scalars['String']>;
  pledge_lte?: InputMaybe<Scalars['String']>;
  pledge_in?: InputMaybe<Array<Scalars['String']>>;
  pledge_not_in?: InputMaybe<Array<Scalars['String']>>;
  pledge_contains?: InputMaybe<Scalars['String']>;
  pledge_contains_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_contains?: InputMaybe<Scalars['String']>;
  pledge_not_contains_nocase?: InputMaybe<Scalars['String']>;
  pledge_starts_with?: InputMaybe<Scalars['String']>;
  pledge_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_starts_with?: InputMaybe<Scalars['String']>;
  pledge_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_ends_with?: InputMaybe<Scalars['String']>;
  pledge_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_ends_with?: InputMaybe<Scalars['String']>;
  pledge_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledged?: InputMaybe<Scalars['String']>;
  pledged_not?: InputMaybe<Scalars['String']>;
  pledged_gt?: InputMaybe<Scalars['String']>;
  pledged_lt?: InputMaybe<Scalars['String']>;
  pledged_gte?: InputMaybe<Scalars['String']>;
  pledged_lte?: InputMaybe<Scalars['String']>;
  pledged_in?: InputMaybe<Array<Scalars['String']>>;
  pledged_not_in?: InputMaybe<Array<Scalars['String']>>;
  pledged_contains?: InputMaybe<Scalars['String']>;
  pledged_contains_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_contains?: InputMaybe<Scalars['String']>;
  pledged_not_contains_nocase?: InputMaybe<Scalars['String']>;
  pledged_starts_with?: InputMaybe<Scalars['String']>;
  pledged_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_starts_with?: InputMaybe<Scalars['String']>;
  pledged_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_ends_with?: InputMaybe<Scalars['String']>;
  pledged_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledged_not_ends_with?: InputMaybe<Scalars['String']>;
  pledged_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew?: InputMaybe<Scalars['String']>;
  withdrew_not?: InputMaybe<Scalars['String']>;
  withdrew_gt?: InputMaybe<Scalars['String']>;
  withdrew_lt?: InputMaybe<Scalars['String']>;
  withdrew_gte?: InputMaybe<Scalars['String']>;
  withdrew_lte?: InputMaybe<Scalars['String']>;
  withdrew_in?: InputMaybe<Array<Scalars['String']>>;
  withdrew_not_in?: InputMaybe<Array<Scalars['String']>>;
  withdrew_contains?: InputMaybe<Scalars['String']>;
  withdrew_contains_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_contains?: InputMaybe<Scalars['String']>;
  withdrew_not_contains_nocase?: InputMaybe<Scalars['String']>;
  withdrew_starts_with?: InputMaybe<Scalars['String']>;
  withdrew_starts_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_starts_with?: InputMaybe<Scalars['String']>;
  withdrew_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_ends_with?: InputMaybe<Scalars['String']>;
  withdrew_ends_with_nocase?: InputMaybe<Scalars['String']>;
  withdrew_not_ends_with?: InputMaybe<Scalars['String']>;
  withdrew_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type PledgeEventRecord_orderBy =
  | 'id'
  | 'txHash'
  | 'pledge'
  | 'timestamp'
  | 'pledged'
  | 'withdrew';

export type PledgeEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledge?: InputMaybe<Scalars['String']>;
  pledge_not?: InputMaybe<Scalars['String']>;
  pledge_gt?: InputMaybe<Scalars['String']>;
  pledge_lt?: InputMaybe<Scalars['String']>;
  pledge_gte?: InputMaybe<Scalars['String']>;
  pledge_lte?: InputMaybe<Scalars['String']>;
  pledge_in?: InputMaybe<Array<Scalars['String']>>;
  pledge_not_in?: InputMaybe<Array<Scalars['String']>>;
  pledge_contains?: InputMaybe<Scalars['String']>;
  pledge_contains_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_contains?: InputMaybe<Scalars['String']>;
  pledge_not_contains_nocase?: InputMaybe<Scalars['String']>;
  pledge_starts_with?: InputMaybe<Scalars['String']>;
  pledge_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_starts_with?: InputMaybe<Scalars['String']>;
  pledge_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_ends_with?: InputMaybe<Scalars['String']>;
  pledge_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_ends_with?: InputMaybe<Scalars['String']>;
  pledge_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  comment?: InputMaybe<Scalars['String']>;
  comment_not?: InputMaybe<Scalars['String']>;
  comment_gt?: InputMaybe<Scalars['String']>;
  comment_lt?: InputMaybe<Scalars['String']>;
  comment_gte?: InputMaybe<Scalars['String']>;
  comment_lte?: InputMaybe<Scalars['String']>;
  comment_in?: InputMaybe<Array<Scalars['String']>>;
  comment_not_in?: InputMaybe<Array<Scalars['String']>>;
  comment_contains?: InputMaybe<Scalars['String']>;
  comment_contains_nocase?: InputMaybe<Scalars['String']>;
  comment_not_contains?: InputMaybe<Scalars['String']>;
  comment_not_contains_nocase?: InputMaybe<Scalars['String']>;
  comment_starts_with?: InputMaybe<Scalars['String']>;
  comment_starts_with_nocase?: InputMaybe<Scalars['String']>;
  comment_not_starts_with?: InputMaybe<Scalars['String']>;
  comment_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  comment_ends_with?: InputMaybe<Scalars['String']>;
  comment_ends_with_nocase?: InputMaybe<Scalars['String']>;
  comment_not_ends_with?: InputMaybe<Scalars['String']>;
  comment_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  amount?: InputMaybe<Scalars['BigInt']>;
  amount_not?: InputMaybe<Scalars['BigInt']>;
  amount_gt?: InputMaybe<Scalars['BigInt']>;
  amount_lt?: InputMaybe<Scalars['BigInt']>;
  amount_gte?: InputMaybe<Scalars['BigInt']>;
  amount_lte?: InputMaybe<Scalars['BigInt']>;
  amount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  amount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledgeBalance?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_not?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeBalance_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeRaised?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_not?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeRaised_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeWithdrawnAmount?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_not?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeWithdrawnAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgePledges?: InputMaybe<Scalars['Int']>;
  pledgePledges_not?: InputMaybe<Scalars['Int']>;
  pledgePledges_gt?: InputMaybe<Scalars['Int']>;
  pledgePledges_lt?: InputMaybe<Scalars['Int']>;
  pledgePledges_gte?: InputMaybe<Scalars['Int']>;
  pledgePledges_lte?: InputMaybe<Scalars['Int']>;
  pledgePledges_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgePledges_not_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgeWithdrawCount?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_not?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_gt?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_lt?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_gte?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_lte?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgeWithdrawCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  commonGoodRaised?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_not?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_gt?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_lt?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_gte?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_lte?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodRaised_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodBalance?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_not?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_gt?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_lt?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_gte?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_lte?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodBalance_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodWithdrawnAmount?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_not?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_gt?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_lt?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_gte?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_lte?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodWithdrawnAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodPledgerCount?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_not?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_gt?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_lt?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_gte?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_lte?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_in?: InputMaybe<Array<Scalars['Int']>>;
  commonGoodPledgerCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type PledgeEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'pledge'
  | 'comment'
  | 'amount'
  | 'by'
  | 'pledgeBalance'
  | 'pledgeRaised'
  | 'pledgeWithdrawnAmount'
  | 'pledgePledges'
  | 'pledgeWithdrawCount'
  | 'commonGoodRaised'
  | 'commonGoodBalance'
  | 'commonGoodWithdrawnAmount'
  | 'commonGoodPledgerCount';

export type PledgeRecord = {
  id: Scalars['ID'];
  by: EoaRecord;
  commonGood: CommonGoodRecord;
  balance: Scalars['BigInt'];
  raised: Scalars['BigInt'];
  withdrawnAmount: Scalars['BigInt'];
  pledges: Scalars['Int'];
  withdrawCount: Scalars['Int'];
  withdrawn: Scalars['Boolean'];
  pledgeEvents: Array<PledgeEvent>;
  withdrawEvent: Array<PledgeWithdrawnEvent>;
  events: Array<PledgeEventRecord>;
};


export type PledgeRecordpledgeEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEvent_filter>;
};


export type PledgeRecordwithdrawEventArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeWithdrawnEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeWithdrawnEvent_filter>;
};


export type PledgeRecordeventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEventRecord_filter>;
};

export type PledgeRecord_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  balance?: InputMaybe<Scalars['BigInt']>;
  balance_not?: InputMaybe<Scalars['BigInt']>;
  balance_gt?: InputMaybe<Scalars['BigInt']>;
  balance_lt?: InputMaybe<Scalars['BigInt']>;
  balance_gte?: InputMaybe<Scalars['BigInt']>;
  balance_lte?: InputMaybe<Scalars['BigInt']>;
  balance_in?: InputMaybe<Array<Scalars['BigInt']>>;
  balance_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  raised?: InputMaybe<Scalars['BigInt']>;
  raised_not?: InputMaybe<Scalars['BigInt']>;
  raised_gt?: InputMaybe<Scalars['BigInt']>;
  raised_lt?: InputMaybe<Scalars['BigInt']>;
  raised_gte?: InputMaybe<Scalars['BigInt']>;
  raised_lte?: InputMaybe<Scalars['BigInt']>;
  raised_in?: InputMaybe<Array<Scalars['BigInt']>>;
  raised_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  withdrawnAmount?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_not?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_gt?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_lt?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_gte?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_lte?: InputMaybe<Scalars['BigInt']>;
  withdrawnAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  withdrawnAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledges?: InputMaybe<Scalars['Int']>;
  pledges_not?: InputMaybe<Scalars['Int']>;
  pledges_gt?: InputMaybe<Scalars['Int']>;
  pledges_lt?: InputMaybe<Scalars['Int']>;
  pledges_gte?: InputMaybe<Scalars['Int']>;
  pledges_lte?: InputMaybe<Scalars['Int']>;
  pledges_in?: InputMaybe<Array<Scalars['Int']>>;
  pledges_not_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrawCount?: InputMaybe<Scalars['Int']>;
  withdrawCount_not?: InputMaybe<Scalars['Int']>;
  withdrawCount_gt?: InputMaybe<Scalars['Int']>;
  withdrawCount_lt?: InputMaybe<Scalars['Int']>;
  withdrawCount_gte?: InputMaybe<Scalars['Int']>;
  withdrawCount_lte?: InputMaybe<Scalars['Int']>;
  withdrawCount_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrawCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  withdrawn?: InputMaybe<Scalars['Boolean']>;
  withdrawn_not?: InputMaybe<Scalars['Boolean']>;
  withdrawn_in?: InputMaybe<Array<Scalars['Boolean']>>;
  withdrawn_not_in?: InputMaybe<Array<Scalars['Boolean']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type PledgeRecord_orderBy =
  | 'id'
  | 'by'
  | 'commonGood'
  | 'balance'
  | 'raised'
  | 'withdrawnAmount'
  | 'pledges'
  | 'withdrawCount'
  | 'withdrawn'
  | 'pledgeEvents'
  | 'withdrawEvent'
  | 'events';

export type PledgeWithdrawnEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  pledge: PledgeRecord;
  comment?: Maybe<Scalars['String']>;
  amountWithdrawn: Scalars['BigInt'];
  by: EoaRecord;
  pledgeBalance: Scalars['BigInt'];
  pledgeRaised: Scalars['BigInt'];
  pledgeWithdrawnAmount: Scalars['BigInt'];
  pledgePledges: Scalars['Int'];
  pledgeWithdrawCount: Scalars['Int'];
  commonGoodRaised: Scalars['BigInt'];
  commonGoodBalance: Scalars['BigInt'];
  commonGoodWithdrawnAmount: Scalars['BigInt'];
  commonGoodPledgerCount: Scalars['Int'];
};

export type PledgeWithdrawnEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledge?: InputMaybe<Scalars['String']>;
  pledge_not?: InputMaybe<Scalars['String']>;
  pledge_gt?: InputMaybe<Scalars['String']>;
  pledge_lt?: InputMaybe<Scalars['String']>;
  pledge_gte?: InputMaybe<Scalars['String']>;
  pledge_lte?: InputMaybe<Scalars['String']>;
  pledge_in?: InputMaybe<Array<Scalars['String']>>;
  pledge_not_in?: InputMaybe<Array<Scalars['String']>>;
  pledge_contains?: InputMaybe<Scalars['String']>;
  pledge_contains_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_contains?: InputMaybe<Scalars['String']>;
  pledge_not_contains_nocase?: InputMaybe<Scalars['String']>;
  pledge_starts_with?: InputMaybe<Scalars['String']>;
  pledge_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_starts_with?: InputMaybe<Scalars['String']>;
  pledge_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_ends_with?: InputMaybe<Scalars['String']>;
  pledge_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledge_not_ends_with?: InputMaybe<Scalars['String']>;
  pledge_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  comment?: InputMaybe<Scalars['String']>;
  comment_not?: InputMaybe<Scalars['String']>;
  comment_gt?: InputMaybe<Scalars['String']>;
  comment_lt?: InputMaybe<Scalars['String']>;
  comment_gte?: InputMaybe<Scalars['String']>;
  comment_lte?: InputMaybe<Scalars['String']>;
  comment_in?: InputMaybe<Array<Scalars['String']>>;
  comment_not_in?: InputMaybe<Array<Scalars['String']>>;
  comment_contains?: InputMaybe<Scalars['String']>;
  comment_contains_nocase?: InputMaybe<Scalars['String']>;
  comment_not_contains?: InputMaybe<Scalars['String']>;
  comment_not_contains_nocase?: InputMaybe<Scalars['String']>;
  comment_starts_with?: InputMaybe<Scalars['String']>;
  comment_starts_with_nocase?: InputMaybe<Scalars['String']>;
  comment_not_starts_with?: InputMaybe<Scalars['String']>;
  comment_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  comment_ends_with?: InputMaybe<Scalars['String']>;
  comment_ends_with_nocase?: InputMaybe<Scalars['String']>;
  comment_not_ends_with?: InputMaybe<Scalars['String']>;
  comment_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  amountWithdrawn?: InputMaybe<Scalars['BigInt']>;
  amountWithdrawn_not?: InputMaybe<Scalars['BigInt']>;
  amountWithdrawn_gt?: InputMaybe<Scalars['BigInt']>;
  amountWithdrawn_lt?: InputMaybe<Scalars['BigInt']>;
  amountWithdrawn_gte?: InputMaybe<Scalars['BigInt']>;
  amountWithdrawn_lte?: InputMaybe<Scalars['BigInt']>;
  amountWithdrawn_in?: InputMaybe<Array<Scalars['BigInt']>>;
  amountWithdrawn_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  pledgeBalance?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_not?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeBalance_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeBalance_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeRaised?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_not?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeRaised_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeRaised_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeWithdrawnAmount?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_not?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_gt?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_lt?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_gte?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_lte?: InputMaybe<Scalars['BigInt']>;
  pledgeWithdrawnAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgeWithdrawnAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  pledgePledges?: InputMaybe<Scalars['Int']>;
  pledgePledges_not?: InputMaybe<Scalars['Int']>;
  pledgePledges_gt?: InputMaybe<Scalars['Int']>;
  pledgePledges_lt?: InputMaybe<Scalars['Int']>;
  pledgePledges_gte?: InputMaybe<Scalars['Int']>;
  pledgePledges_lte?: InputMaybe<Scalars['Int']>;
  pledgePledges_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgePledges_not_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgeWithdrawCount?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_not?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_gt?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_lt?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_gte?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_lte?: InputMaybe<Scalars['Int']>;
  pledgeWithdrawCount_in?: InputMaybe<Array<Scalars['Int']>>;
  pledgeWithdrawCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  commonGoodRaised?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_not?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_gt?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_lt?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_gte?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_lte?: InputMaybe<Scalars['BigInt']>;
  commonGoodRaised_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodRaised_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodBalance?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_not?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_gt?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_lt?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_gte?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_lte?: InputMaybe<Scalars['BigInt']>;
  commonGoodBalance_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodBalance_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodWithdrawnAmount?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_not?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_gt?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_lt?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_gte?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_lte?: InputMaybe<Scalars['BigInt']>;
  commonGoodWithdrawnAmount_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodWithdrawnAmount_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGoodPledgerCount?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_not?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_gt?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_lt?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_gte?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_lte?: InputMaybe<Scalars['Int']>;
  commonGoodPledgerCount_in?: InputMaybe<Array<Scalars['Int']>>;
  commonGoodPledgerCount_not_in?: InputMaybe<Array<Scalars['Int']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type PledgeWithdrawnEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'pledge'
  | 'comment'
  | 'amountWithdrawn'
  | 'by'
  | 'pledgeBalance'
  | 'pledgeRaised'
  | 'pledgeWithdrawnAmount'
  | 'pledgePledges'
  | 'pledgeWithdrawCount'
  | 'commonGoodRaised'
  | 'commonGoodBalance'
  | 'commonGoodWithdrawnAmount'
  | 'commonGoodPledgerCount';

export type Query = {
  factoryRecord?: Maybe<FactoryRecord>;
  factoryRecords: Array<FactoryRecord>;
  commonGoodCreatedEvent?: Maybe<CommonGoodCreatedEvent>;
  commonGoodCreatedEvents: Array<CommonGoodCreatedEvent>;
  pledgeEvent?: Maybe<PledgeEvent>;
  pledgeEvents: Array<PledgeEvent>;
  pledgeWithdrawnEvent?: Maybe<PledgeWithdrawnEvent>;
  pledgeWithdrawnEvents: Array<PledgeWithdrawnEvent>;
  metadataUpdatedEvent?: Maybe<MetadataUpdatedEvent>;
  metadataUpdatedEvents: Array<MetadataUpdatedEvent>;
  announcementEvent?: Maybe<AnnouncementEvent>;
  announcementEvents: Array<AnnouncementEvent>;
  verdictEvent?: Maybe<VerdictEvent>;
  verdictEvents: Array<VerdictEvent>;
  fundRaisingTimedOutEvent?: Maybe<FundRaisingTimedOutEvent>;
  fundRaisingTimedOutEvents: Array<FundRaisingTimedOutEvent>;
  judgeEvaluationTimedOutEvent?: Maybe<JudgeEvaluationTimedOutEvent>;
  judgeEvaluationTimedOutEvents: Array<JudgeEvaluationTimedOutEvent>;
  fundsClaimedEvent?: Maybe<FundsClaimedEvent>;
  fundsClaimedEvents: Array<FundsClaimedEvent>;
  commonGoodEventRecord?: Maybe<CommonGoodEventRecord>;
  commonGoodEventRecords: Array<CommonGoodEventRecord>;
  commonGoodRecord?: Maybe<CommonGoodRecord>;
  commonGoodRecords: Array<CommonGoodRecord>;
  pledgeEventRecord?: Maybe<PledgeEventRecord>;
  pledgeEventRecords: Array<PledgeEventRecord>;
  pledgeRecord?: Maybe<PledgeRecord>;
  pledgeRecords: Array<PledgeRecord>;
  eoaEventRecord?: Maybe<EoaEventRecord>;
  eoaEventRecords: Array<EoaEventRecord>;
  eoaRecord?: Maybe<EoaRecord>;
  eoaRecords: Array<EoaRecord>;
  /** Access to subgraph metadata */
  _meta?: Maybe<_Meta_>;
};


export type QueryfactoryRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryfactoryRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FactoryRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FactoryRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerycommonGoodCreatedEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerycommonGoodCreatedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodCreatedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodCreatedEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeWithdrawnEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeWithdrawnEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeWithdrawnEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeWithdrawnEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerymetadataUpdatedEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerymetadataUpdatedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<MetadataUpdatedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<MetadataUpdatedEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryannouncementEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryannouncementEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<AnnouncementEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<AnnouncementEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryverdictEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryverdictEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<VerdictEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<VerdictEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryfundRaisingTimedOutEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryfundRaisingTimedOutEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FundRaisingTimedOutEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FundRaisingTimedOutEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryjudgeEvaluationTimedOutEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryjudgeEvaluationTimedOutEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<JudgeEvaluationTimedOutEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<JudgeEvaluationTimedOutEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryfundsClaimedEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryfundsClaimedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FundsClaimedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FundsClaimedEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerycommonGoodEventRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerycommonGoodEventRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodEventRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerycommonGoodRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerycommonGoodRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeEventRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeEventRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEventRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QuerypledgeRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryeoaEventRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryeoaEventRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<EoaEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<EoaEventRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryeoaRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type QueryeoaRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<EoaRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<EoaRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type Query_metaArgs = {
  block?: InputMaybe<Block_height>;
};

export type Subscription = {
  factoryRecord?: Maybe<FactoryRecord>;
  factoryRecords: Array<FactoryRecord>;
  commonGoodCreatedEvent?: Maybe<CommonGoodCreatedEvent>;
  commonGoodCreatedEvents: Array<CommonGoodCreatedEvent>;
  pledgeEvent?: Maybe<PledgeEvent>;
  pledgeEvents: Array<PledgeEvent>;
  pledgeWithdrawnEvent?: Maybe<PledgeWithdrawnEvent>;
  pledgeWithdrawnEvents: Array<PledgeWithdrawnEvent>;
  metadataUpdatedEvent?: Maybe<MetadataUpdatedEvent>;
  metadataUpdatedEvents: Array<MetadataUpdatedEvent>;
  announcementEvent?: Maybe<AnnouncementEvent>;
  announcementEvents: Array<AnnouncementEvent>;
  verdictEvent?: Maybe<VerdictEvent>;
  verdictEvents: Array<VerdictEvent>;
  fundRaisingTimedOutEvent?: Maybe<FundRaisingTimedOutEvent>;
  fundRaisingTimedOutEvents: Array<FundRaisingTimedOutEvent>;
  judgeEvaluationTimedOutEvent?: Maybe<JudgeEvaluationTimedOutEvent>;
  judgeEvaluationTimedOutEvents: Array<JudgeEvaluationTimedOutEvent>;
  fundsClaimedEvent?: Maybe<FundsClaimedEvent>;
  fundsClaimedEvents: Array<FundsClaimedEvent>;
  commonGoodEventRecord?: Maybe<CommonGoodEventRecord>;
  commonGoodEventRecords: Array<CommonGoodEventRecord>;
  commonGoodRecord?: Maybe<CommonGoodRecord>;
  commonGoodRecords: Array<CommonGoodRecord>;
  pledgeEventRecord?: Maybe<PledgeEventRecord>;
  pledgeEventRecords: Array<PledgeEventRecord>;
  pledgeRecord?: Maybe<PledgeRecord>;
  pledgeRecords: Array<PledgeRecord>;
  eoaEventRecord?: Maybe<EoaEventRecord>;
  eoaEventRecords: Array<EoaEventRecord>;
  eoaRecord?: Maybe<EoaRecord>;
  eoaRecords: Array<EoaRecord>;
  /** Access to subgraph metadata */
  _meta?: Maybe<_Meta_>;
};


export type SubscriptionfactoryRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionfactoryRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FactoryRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FactoryRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioncommonGoodCreatedEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioncommonGoodCreatedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodCreatedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodCreatedEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeWithdrawnEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeWithdrawnEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeWithdrawnEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeWithdrawnEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionmetadataUpdatedEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionmetadataUpdatedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<MetadataUpdatedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<MetadataUpdatedEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionannouncementEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionannouncementEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<AnnouncementEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<AnnouncementEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionverdictEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionverdictEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<VerdictEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<VerdictEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionfundRaisingTimedOutEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionfundRaisingTimedOutEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FundRaisingTimedOutEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FundRaisingTimedOutEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionjudgeEvaluationTimedOutEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionjudgeEvaluationTimedOutEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<JudgeEvaluationTimedOutEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<JudgeEvaluationTimedOutEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionfundsClaimedEventArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionfundsClaimedEventsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<FundsClaimedEvent_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<FundsClaimedEvent_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioncommonGoodEventRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioncommonGoodEventRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodEventRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioncommonGoodRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioncommonGoodRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<CommonGoodRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<CommonGoodRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeEventRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeEventRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeEventRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptionpledgeRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<PledgeRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<PledgeRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioneoaEventRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioneoaEventRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<EoaEventRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<EoaEventRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioneoaRecordArgs = {
  id: Scalars['ID'];
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type SubscriptioneoaRecordsArgs = {
  skip?: InputMaybe<Scalars['Int']>;
  first?: InputMaybe<Scalars['Int']>;
  orderBy?: InputMaybe<EoaRecord_orderBy>;
  orderDirection?: InputMaybe<OrderDirection>;
  where?: InputMaybe<EoaRecord_filter>;
  block?: InputMaybe<Block_height>;
  subgraphError?: _SubgraphErrorPolicy_;
};


export type Subscription_metaArgs = {
  block?: InputMaybe<Block_height>;
};

export type VerdictEvent = {
  id: Scalars['ID'];
  txHash: Scalars['Bytes'];
  timestamp: Scalars['BigInt'];
  commonGood: CommonGoodRecord;
  winner: EoaRecord;
  comment?: Maybe<Scalars['String']>;
  raised: Scalars['BigInt'];
  by: EoaRecord;
  success?: Maybe<Scalars['Boolean']>;
};

export type VerdictEvent_filter = {
  id?: InputMaybe<Scalars['ID']>;
  id_not?: InputMaybe<Scalars['ID']>;
  id_gt?: InputMaybe<Scalars['ID']>;
  id_lt?: InputMaybe<Scalars['ID']>;
  id_gte?: InputMaybe<Scalars['ID']>;
  id_lte?: InputMaybe<Scalars['ID']>;
  id_in?: InputMaybe<Array<Scalars['ID']>>;
  id_not_in?: InputMaybe<Array<Scalars['ID']>>;
  txHash?: InputMaybe<Scalars['Bytes']>;
  txHash_not?: InputMaybe<Scalars['Bytes']>;
  txHash_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_not_in?: InputMaybe<Array<Scalars['Bytes']>>;
  txHash_contains?: InputMaybe<Scalars['Bytes']>;
  txHash_not_contains?: InputMaybe<Scalars['Bytes']>;
  timestamp?: InputMaybe<Scalars['BigInt']>;
  timestamp_not?: InputMaybe<Scalars['BigInt']>;
  timestamp_gt?: InputMaybe<Scalars['BigInt']>;
  timestamp_lt?: InputMaybe<Scalars['BigInt']>;
  timestamp_gte?: InputMaybe<Scalars['BigInt']>;
  timestamp_lte?: InputMaybe<Scalars['BigInt']>;
  timestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  timestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  commonGood?: InputMaybe<Scalars['String']>;
  commonGood_not?: InputMaybe<Scalars['String']>;
  commonGood_gt?: InputMaybe<Scalars['String']>;
  commonGood_lt?: InputMaybe<Scalars['String']>;
  commonGood_gte?: InputMaybe<Scalars['String']>;
  commonGood_lte?: InputMaybe<Scalars['String']>;
  commonGood_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_not_in?: InputMaybe<Array<Scalars['String']>>;
  commonGood_contains?: InputMaybe<Scalars['String']>;
  commonGood_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_contains?: InputMaybe<Scalars['String']>;
  commonGood_not_contains_nocase?: InputMaybe<Scalars['String']>;
  commonGood_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with?: InputMaybe<Scalars['String']>;
  commonGood_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_ends_with_nocase?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with?: InputMaybe<Scalars['String']>;
  commonGood_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  winner?: InputMaybe<Scalars['String']>;
  winner_not?: InputMaybe<Scalars['String']>;
  winner_gt?: InputMaybe<Scalars['String']>;
  winner_lt?: InputMaybe<Scalars['String']>;
  winner_gte?: InputMaybe<Scalars['String']>;
  winner_lte?: InputMaybe<Scalars['String']>;
  winner_in?: InputMaybe<Array<Scalars['String']>>;
  winner_not_in?: InputMaybe<Array<Scalars['String']>>;
  winner_contains?: InputMaybe<Scalars['String']>;
  winner_contains_nocase?: InputMaybe<Scalars['String']>;
  winner_not_contains?: InputMaybe<Scalars['String']>;
  winner_not_contains_nocase?: InputMaybe<Scalars['String']>;
  winner_starts_with?: InputMaybe<Scalars['String']>;
  winner_starts_with_nocase?: InputMaybe<Scalars['String']>;
  winner_not_starts_with?: InputMaybe<Scalars['String']>;
  winner_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  winner_ends_with?: InputMaybe<Scalars['String']>;
  winner_ends_with_nocase?: InputMaybe<Scalars['String']>;
  winner_not_ends_with?: InputMaybe<Scalars['String']>;
  winner_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  comment?: InputMaybe<Scalars['String']>;
  comment_not?: InputMaybe<Scalars['String']>;
  comment_gt?: InputMaybe<Scalars['String']>;
  comment_lt?: InputMaybe<Scalars['String']>;
  comment_gte?: InputMaybe<Scalars['String']>;
  comment_lte?: InputMaybe<Scalars['String']>;
  comment_in?: InputMaybe<Array<Scalars['String']>>;
  comment_not_in?: InputMaybe<Array<Scalars['String']>>;
  comment_contains?: InputMaybe<Scalars['String']>;
  comment_contains_nocase?: InputMaybe<Scalars['String']>;
  comment_not_contains?: InputMaybe<Scalars['String']>;
  comment_not_contains_nocase?: InputMaybe<Scalars['String']>;
  comment_starts_with?: InputMaybe<Scalars['String']>;
  comment_starts_with_nocase?: InputMaybe<Scalars['String']>;
  comment_not_starts_with?: InputMaybe<Scalars['String']>;
  comment_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  comment_ends_with?: InputMaybe<Scalars['String']>;
  comment_ends_with_nocase?: InputMaybe<Scalars['String']>;
  comment_not_ends_with?: InputMaybe<Scalars['String']>;
  comment_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  raised?: InputMaybe<Scalars['BigInt']>;
  raised_not?: InputMaybe<Scalars['BigInt']>;
  raised_gt?: InputMaybe<Scalars['BigInt']>;
  raised_lt?: InputMaybe<Scalars['BigInt']>;
  raised_gte?: InputMaybe<Scalars['BigInt']>;
  raised_lte?: InputMaybe<Scalars['BigInt']>;
  raised_in?: InputMaybe<Array<Scalars['BigInt']>>;
  raised_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  by?: InputMaybe<Scalars['String']>;
  by_not?: InputMaybe<Scalars['String']>;
  by_gt?: InputMaybe<Scalars['String']>;
  by_lt?: InputMaybe<Scalars['String']>;
  by_gte?: InputMaybe<Scalars['String']>;
  by_lte?: InputMaybe<Scalars['String']>;
  by_in?: InputMaybe<Array<Scalars['String']>>;
  by_not_in?: InputMaybe<Array<Scalars['String']>>;
  by_contains?: InputMaybe<Scalars['String']>;
  by_contains_nocase?: InputMaybe<Scalars['String']>;
  by_not_contains?: InputMaybe<Scalars['String']>;
  by_not_contains_nocase?: InputMaybe<Scalars['String']>;
  by_starts_with?: InputMaybe<Scalars['String']>;
  by_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_starts_with?: InputMaybe<Scalars['String']>;
  by_not_starts_with_nocase?: InputMaybe<Scalars['String']>;
  by_ends_with?: InputMaybe<Scalars['String']>;
  by_ends_with_nocase?: InputMaybe<Scalars['String']>;
  by_not_ends_with?: InputMaybe<Scalars['String']>;
  by_not_ends_with_nocase?: InputMaybe<Scalars['String']>;
  success?: InputMaybe<Scalars['Boolean']>;
  success_not?: InputMaybe<Scalars['Boolean']>;
  success_in?: InputMaybe<Array<Scalars['Boolean']>>;
  success_not_in?: InputMaybe<Array<Scalars['Boolean']>>;
  /** Filter for the block changed event. */
  _change_block?: InputMaybe<BlockChangedFilter>;
};

export type VerdictEvent_orderBy =
  | 'id'
  | 'txHash'
  | 'timestamp'
  | 'commonGood'
  | 'winner'
  | 'comment'
  | 'raised'
  | 'by'
  | 'success';

export type _Block_ = {
  /** The hash of the block */
  hash?: Maybe<Scalars['Bytes']>;
  /** The block number */
  number: Scalars['Int'];
};

/** The type for the top-level _meta field */
export type _Meta_ = {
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

export type _SubgraphErrorPolicy_ =
  /** Data will be returned even if the subgraph has indexing errors */
  | 'allow'
  /** If the subgraph has indexing errors, data will be omitted. The default. */
  | 'deny';

    }
    export type QueryCommonGoodSdk = {
  /** null **/
  factoryRecord: InContextSdkMethod<CommonGoodTypes.Query['factoryRecord'], CommonGoodTypes.QueryfactoryRecordArgs, MeshContext>,
  /** null **/
  factoryRecords: InContextSdkMethod<CommonGoodTypes.Query['factoryRecords'], CommonGoodTypes.QueryfactoryRecordsArgs, MeshContext>,
  /** null **/
  commonGoodCreatedEvent: InContextSdkMethod<CommonGoodTypes.Query['commonGoodCreatedEvent'], CommonGoodTypes.QuerycommonGoodCreatedEventArgs, MeshContext>,
  /** null **/
  commonGoodCreatedEvents: InContextSdkMethod<CommonGoodTypes.Query['commonGoodCreatedEvents'], CommonGoodTypes.QuerycommonGoodCreatedEventsArgs, MeshContext>,
  /** null **/
  pledgeEvent: InContextSdkMethod<CommonGoodTypes.Query['pledgeEvent'], CommonGoodTypes.QuerypledgeEventArgs, MeshContext>,
  /** null **/
  pledgeEvents: InContextSdkMethod<CommonGoodTypes.Query['pledgeEvents'], CommonGoodTypes.QuerypledgeEventsArgs, MeshContext>,
  /** null **/
  pledgeWithdrawnEvent: InContextSdkMethod<CommonGoodTypes.Query['pledgeWithdrawnEvent'], CommonGoodTypes.QuerypledgeWithdrawnEventArgs, MeshContext>,
  /** null **/
  pledgeWithdrawnEvents: InContextSdkMethod<CommonGoodTypes.Query['pledgeWithdrawnEvents'], CommonGoodTypes.QuerypledgeWithdrawnEventsArgs, MeshContext>,
  /** null **/
  metadataUpdatedEvent: InContextSdkMethod<CommonGoodTypes.Query['metadataUpdatedEvent'], CommonGoodTypes.QuerymetadataUpdatedEventArgs, MeshContext>,
  /** null **/
  metadataUpdatedEvents: InContextSdkMethod<CommonGoodTypes.Query['metadataUpdatedEvents'], CommonGoodTypes.QuerymetadataUpdatedEventsArgs, MeshContext>,
  /** null **/
  announcementEvent: InContextSdkMethod<CommonGoodTypes.Query['announcementEvent'], CommonGoodTypes.QueryannouncementEventArgs, MeshContext>,
  /** null **/
  announcementEvents: InContextSdkMethod<CommonGoodTypes.Query['announcementEvents'], CommonGoodTypes.QueryannouncementEventsArgs, MeshContext>,
  /** null **/
  verdictEvent: InContextSdkMethod<CommonGoodTypes.Query['verdictEvent'], CommonGoodTypes.QueryverdictEventArgs, MeshContext>,
  /** null **/
  verdictEvents: InContextSdkMethod<CommonGoodTypes.Query['verdictEvents'], CommonGoodTypes.QueryverdictEventsArgs, MeshContext>,
  /** null **/
  fundRaisingTimedOutEvent: InContextSdkMethod<CommonGoodTypes.Query['fundRaisingTimedOutEvent'], CommonGoodTypes.QueryfundRaisingTimedOutEventArgs, MeshContext>,
  /** null **/
  fundRaisingTimedOutEvents: InContextSdkMethod<CommonGoodTypes.Query['fundRaisingTimedOutEvents'], CommonGoodTypes.QueryfundRaisingTimedOutEventsArgs, MeshContext>,
  /** null **/
  judgeEvaluationTimedOutEvent: InContextSdkMethod<CommonGoodTypes.Query['judgeEvaluationTimedOutEvent'], CommonGoodTypes.QueryjudgeEvaluationTimedOutEventArgs, MeshContext>,
  /** null **/
  judgeEvaluationTimedOutEvents: InContextSdkMethod<CommonGoodTypes.Query['judgeEvaluationTimedOutEvents'], CommonGoodTypes.QueryjudgeEvaluationTimedOutEventsArgs, MeshContext>,
  /** null **/
  fundsClaimedEvent: InContextSdkMethod<CommonGoodTypes.Query['fundsClaimedEvent'], CommonGoodTypes.QueryfundsClaimedEventArgs, MeshContext>,
  /** null **/
  fundsClaimedEvents: InContextSdkMethod<CommonGoodTypes.Query['fundsClaimedEvents'], CommonGoodTypes.QueryfundsClaimedEventsArgs, MeshContext>,
  /** null **/
  commonGoodEventRecord: InContextSdkMethod<CommonGoodTypes.Query['commonGoodEventRecord'], CommonGoodTypes.QuerycommonGoodEventRecordArgs, MeshContext>,
  /** null **/
  commonGoodEventRecords: InContextSdkMethod<CommonGoodTypes.Query['commonGoodEventRecords'], CommonGoodTypes.QuerycommonGoodEventRecordsArgs, MeshContext>,
  /** null **/
  commonGoodRecord: InContextSdkMethod<CommonGoodTypes.Query['commonGoodRecord'], CommonGoodTypes.QuerycommonGoodRecordArgs, MeshContext>,
  /** null **/
  commonGoodRecords: InContextSdkMethod<CommonGoodTypes.Query['commonGoodRecords'], CommonGoodTypes.QuerycommonGoodRecordsArgs, MeshContext>,
  /** null **/
  pledgeEventRecord: InContextSdkMethod<CommonGoodTypes.Query['pledgeEventRecord'], CommonGoodTypes.QuerypledgeEventRecordArgs, MeshContext>,
  /** null **/
  pledgeEventRecords: InContextSdkMethod<CommonGoodTypes.Query['pledgeEventRecords'], CommonGoodTypes.QuerypledgeEventRecordsArgs, MeshContext>,
  /** null **/
  pledgeRecord: InContextSdkMethod<CommonGoodTypes.Query['pledgeRecord'], CommonGoodTypes.QuerypledgeRecordArgs, MeshContext>,
  /** null **/
  pledgeRecords: InContextSdkMethod<CommonGoodTypes.Query['pledgeRecords'], CommonGoodTypes.QuerypledgeRecordsArgs, MeshContext>,
  /** null **/
  eoaEventRecord: InContextSdkMethod<CommonGoodTypes.Query['eoaEventRecord'], CommonGoodTypes.QueryeoaEventRecordArgs, MeshContext>,
  /** null **/
  eoaEventRecords: InContextSdkMethod<CommonGoodTypes.Query['eoaEventRecords'], CommonGoodTypes.QueryeoaEventRecordsArgs, MeshContext>,
  /** null **/
  eoaRecord: InContextSdkMethod<CommonGoodTypes.Query['eoaRecord'], CommonGoodTypes.QueryeoaRecordArgs, MeshContext>,
  /** null **/
  eoaRecords: InContextSdkMethod<CommonGoodTypes.Query['eoaRecords'], CommonGoodTypes.QueryeoaRecordsArgs, MeshContext>,
  /** Access to subgraph metadata **/
  _meta: InContextSdkMethod<CommonGoodTypes.Query['_meta'], CommonGoodTypes.Query_metaArgs, MeshContext>
};

export type MutationCommonGoodSdk = {

};

export type SubscriptionCommonGoodSdk = {
  /** null **/
  factoryRecord: InContextSdkMethod<CommonGoodTypes.Subscription['factoryRecord'], CommonGoodTypes.SubscriptionfactoryRecordArgs, MeshContext>,
  /** null **/
  factoryRecords: InContextSdkMethod<CommonGoodTypes.Subscription['factoryRecords'], CommonGoodTypes.SubscriptionfactoryRecordsArgs, MeshContext>,
  /** null **/
  commonGoodCreatedEvent: InContextSdkMethod<CommonGoodTypes.Subscription['commonGoodCreatedEvent'], CommonGoodTypes.SubscriptioncommonGoodCreatedEventArgs, MeshContext>,
  /** null **/
  commonGoodCreatedEvents: InContextSdkMethod<CommonGoodTypes.Subscription['commonGoodCreatedEvents'], CommonGoodTypes.SubscriptioncommonGoodCreatedEventsArgs, MeshContext>,
  /** null **/
  pledgeEvent: InContextSdkMethod<CommonGoodTypes.Subscription['pledgeEvent'], CommonGoodTypes.SubscriptionpledgeEventArgs, MeshContext>,
  /** null **/
  pledgeEvents: InContextSdkMethod<CommonGoodTypes.Subscription['pledgeEvents'], CommonGoodTypes.SubscriptionpledgeEventsArgs, MeshContext>,
  /** null **/
  pledgeWithdrawnEvent: InContextSdkMethod<CommonGoodTypes.Subscription['pledgeWithdrawnEvent'], CommonGoodTypes.SubscriptionpledgeWithdrawnEventArgs, MeshContext>,
  /** null **/
  pledgeWithdrawnEvents: InContextSdkMethod<CommonGoodTypes.Subscription['pledgeWithdrawnEvents'], CommonGoodTypes.SubscriptionpledgeWithdrawnEventsArgs, MeshContext>,
  /** null **/
  metadataUpdatedEvent: InContextSdkMethod<CommonGoodTypes.Subscription['metadataUpdatedEvent'], CommonGoodTypes.SubscriptionmetadataUpdatedEventArgs, MeshContext>,
  /** null **/
  metadataUpdatedEvents: InContextSdkMethod<CommonGoodTypes.Subscription['metadataUpdatedEvents'], CommonGoodTypes.SubscriptionmetadataUpdatedEventsArgs, MeshContext>,
  /** null **/
  announcementEvent: InContextSdkMethod<CommonGoodTypes.Subscription['announcementEvent'], CommonGoodTypes.SubscriptionannouncementEventArgs, MeshContext>,
  /** null **/
  announcementEvents: InContextSdkMethod<CommonGoodTypes.Subscription['announcementEvents'], CommonGoodTypes.SubscriptionannouncementEventsArgs, MeshContext>,
  /** null **/
  verdictEvent: InContextSdkMethod<CommonGoodTypes.Subscription['verdictEvent'], CommonGoodTypes.SubscriptionverdictEventArgs, MeshContext>,
  /** null **/
  verdictEvents: InContextSdkMethod<CommonGoodTypes.Subscription['verdictEvents'], CommonGoodTypes.SubscriptionverdictEventsArgs, MeshContext>,
  /** null **/
  fundRaisingTimedOutEvent: InContextSdkMethod<CommonGoodTypes.Subscription['fundRaisingTimedOutEvent'], CommonGoodTypes.SubscriptionfundRaisingTimedOutEventArgs, MeshContext>,
  /** null **/
  fundRaisingTimedOutEvents: InContextSdkMethod<CommonGoodTypes.Subscription['fundRaisingTimedOutEvents'], CommonGoodTypes.SubscriptionfundRaisingTimedOutEventsArgs, MeshContext>,
  /** null **/
  judgeEvaluationTimedOutEvent: InContextSdkMethod<CommonGoodTypes.Subscription['judgeEvaluationTimedOutEvent'], CommonGoodTypes.SubscriptionjudgeEvaluationTimedOutEventArgs, MeshContext>,
  /** null **/
  judgeEvaluationTimedOutEvents: InContextSdkMethod<CommonGoodTypes.Subscription['judgeEvaluationTimedOutEvents'], CommonGoodTypes.SubscriptionjudgeEvaluationTimedOutEventsArgs, MeshContext>,
  /** null **/
  fundsClaimedEvent: InContextSdkMethod<CommonGoodTypes.Subscription['fundsClaimedEvent'], CommonGoodTypes.SubscriptionfundsClaimedEventArgs, MeshContext>,
  /** null **/
  fundsClaimedEvents: InContextSdkMethod<CommonGoodTypes.Subscription['fundsClaimedEvents'], CommonGoodTypes.SubscriptionfundsClaimedEventsArgs, MeshContext>,
  /** null **/
  commonGoodEventRecord: InContextSdkMethod<CommonGoodTypes.Subscription['commonGoodEventRecord'], CommonGoodTypes.SubscriptioncommonGoodEventRecordArgs, MeshContext>,
  /** null **/
  commonGoodEventRecords: InContextSdkMethod<CommonGoodTypes.Subscription['commonGoodEventRecords'], CommonGoodTypes.SubscriptioncommonGoodEventRecordsArgs, MeshContext>,
  /** null **/
  commonGoodRecord: InContextSdkMethod<CommonGoodTypes.Subscription['commonGoodRecord'], CommonGoodTypes.SubscriptioncommonGoodRecordArgs, MeshContext>,
  /** null **/
  commonGoodRecords: InContextSdkMethod<CommonGoodTypes.Subscription['commonGoodRecords'], CommonGoodTypes.SubscriptioncommonGoodRecordsArgs, MeshContext>,
  /** null **/
  pledgeEventRecord: InContextSdkMethod<CommonGoodTypes.Subscription['pledgeEventRecord'], CommonGoodTypes.SubscriptionpledgeEventRecordArgs, MeshContext>,
  /** null **/
  pledgeEventRecords: InContextSdkMethod<CommonGoodTypes.Subscription['pledgeEventRecords'], CommonGoodTypes.SubscriptionpledgeEventRecordsArgs, MeshContext>,
  /** null **/
  pledgeRecord: InContextSdkMethod<CommonGoodTypes.Subscription['pledgeRecord'], CommonGoodTypes.SubscriptionpledgeRecordArgs, MeshContext>,
  /** null **/
  pledgeRecords: InContextSdkMethod<CommonGoodTypes.Subscription['pledgeRecords'], CommonGoodTypes.SubscriptionpledgeRecordsArgs, MeshContext>,
  /** null **/
  eoaEventRecord: InContextSdkMethod<CommonGoodTypes.Subscription['eoaEventRecord'], CommonGoodTypes.SubscriptioneoaEventRecordArgs, MeshContext>,
  /** null **/
  eoaEventRecords: InContextSdkMethod<CommonGoodTypes.Subscription['eoaEventRecords'], CommonGoodTypes.SubscriptioneoaEventRecordsArgs, MeshContext>,
  /** null **/
  eoaRecord: InContextSdkMethod<CommonGoodTypes.Subscription['eoaRecord'], CommonGoodTypes.SubscriptioneoaRecordArgs, MeshContext>,
  /** null **/
  eoaRecords: InContextSdkMethod<CommonGoodTypes.Subscription['eoaRecords'], CommonGoodTypes.SubscriptioneoaRecordsArgs, MeshContext>,
  /** Access to subgraph metadata **/
  _meta: InContextSdkMethod<CommonGoodTypes.Subscription['_meta'], CommonGoodTypes.Subscription_metaArgs, MeshContext>
};

export type CommonGoodContext = {
      ["common-good"]: { Query: QueryCommonGoodSdk, Mutation: MutationCommonGoodSdk, Subscription: SubscriptionCommonGoodSdk },
      
    };

export type MeshContext = CommonGoodContext & BaseMeshContext;


import { getMesh, ExecuteMeshFn, SubscribeMeshFn } from '@graphql-mesh/runtime';
import { MeshStore, FsStoreStorageAdapter } from '@graphql-mesh/store';
import { path as pathModule } from '@graphql-mesh/cross-helpers';

const baseDir = pathModule.join(typeof __dirname === 'string' ? __dirname : '/', '..');

const importFn = (moduleId: string) => {
  const relativeModuleId = (pathModule.isAbsolute(moduleId) ? pathModule.relative(baseDir, moduleId) : moduleId).split('\\').join('/').replace(baseDir + '/', '');
  switch(relativeModuleId) {
    case ".graphclient/sources/common-good/introspectionSchema":
      return import("./sources/common-good/introspectionSchema");
    
    default:
      return Promise.reject(new Error(`Cannot find module '${relativeModuleId}'.`));
  }
};

const rootStore = new MeshStore('.graphclient', new FsStoreStorageAdapter({
  cwd: baseDir,
  importFn,
  fileType: "ts",
}), {
  readonly: true,
  validate: false
});

import type { GetMeshOptions } from '@graphql-mesh/runtime';
import type { YamlConfig } from '@graphql-mesh/types';
import { PubSub } from '@graphql-mesh/utils';
import MeshCache from "@graphql-mesh/cache-localforage";
import { fetchFactory } from 'fetchache';
import { fetch, Request, Response } from 'cross-undici-fetch';
import { DefaultLogger } from '@graphql-mesh/utils';
import GraphqlHandler from "@graphql-mesh/graphql"
import BareMerger from "@graphql-mesh/merger-bare";
import { printWithCache } from '@graphql-mesh/utils';
export const rawServeConfig: YamlConfig.Config['serve'] = undefined as any
export async function getMeshOptions(): Promise<GetMeshOptions> {
const pubsub = new PubSub();
const cache = new (MeshCache as any)({
      ...({} as any),
      importFn,
      store: rootStore.child('cache'),
      pubsub,
    } as any)
const fetchFn = fetchFactory({ cache, fetch, Request, Response });
const sourcesStore = rootStore.child('sources');
const logger = new DefaultLogger("GraphClient");
const sources = [];
const transforms = [];
const additionalEnvelopPlugins = [];
const commonGoodTransforms = [];
const additionalTypeDefs = [] as any[];
const commonGoodHandler = new GraphqlHandler({
              name: "common-good",
              config: {"endpoint":"https://api.thegraph.com/subgraphs/name/amosel/daostack-common-good"},
              baseDir,
              cache,
              pubsub,
              store: sourcesStore.child("common-good"),
              logger: logger.child("common-good"),
              importFn,
              fetchFn,
            });
sources[0] = {
          name: 'common-good',
          handler: commonGoodHandler,
          transforms: commonGoodTransforms
        }
const merger = new(BareMerger as any)({
        cache,
        pubsub,
        logger: logger.child('bareMerger'),
        store: rootStore.child('bareMerger')
      })
const additionalResolvers = [] as any[]

  return {
    sources,
    transforms,
    additionalTypeDefs,
    additionalResolvers,
    cache,
    pubsub,
    merger,
    logger,
    additionalEnvelopPlugins,
    get documents() {
      return [
      {
        document: CommonGoodListDocument,
        get rawSDL() {
          return printWithCache(CommonGoodListDocument);
        },
        location: 'CommonGoodListDocument.graphql'
      },{
        document: CommonGoodPageDocument,
        get rawSDL() {
          return printWithCache(CommonGoodPageDocument);
        },
        location: 'CommonGoodPageDocument.graphql'
      },{
        document: PledgesForAddressDocument,
        get rawSDL() {
          return printWithCache(PledgesForAddressDocument);
        },
        location: 'PledgesForAddressDocument.graphql'
      },{
        document: RefundPledgeDocument,
        get rawSDL() {
          return printWithCache(RefundPledgeDocument);
        },
        location: 'RefundPledgeDocument.graphql'
      }
    ];
    },
  };
}

let meshInstance$: Promise<MeshInstance<MeshContext>>;

export function getBuiltGraphClient(): Promise<MeshInstance<MeshContext>> {
  if (meshInstance$ == null) {
    meshInstance$ = getMeshOptions().then(meshOptions => getMesh<MeshContext>(meshOptions)).then(mesh => {
      const id$ = mesh.pubsub.subscribe('destroy', () => {
        meshInstance$ = undefined;
        id$.then(id => mesh.pubsub.unsubscribe(id)).catch(err => console.error(err));
      });
      return mesh;
    });
  }
  return meshInstance$;
}

export const execute: ExecuteMeshFn = (...args) => getBuiltGraphClient().then(({ execute }) => execute(...args));

export const subscribe: SubscribeMeshFn = (...args) => getBuiltGraphClient().then(({ subscribe }) => subscribe(...args));
export function getBuiltGraphSDK<TGlobalContext = any, TOperationContext = any>(globalContext?: TGlobalContext) {
  const sdkRequester$ = getBuiltGraphClient().then(({ sdkRequesterFactory }) => sdkRequesterFactory(globalContext));
  return getSdk<TOperationContext>((...args) => sdkRequester$.then(sdkRequester => sdkRequester(...args)));
}
export type CommonGoodListQueryVariables = Exact<{ [key: string]: never; }>;


export type CommonGoodListQuery = { commonGoodRecords: Array<(
    Pick<CommonGoodRecord, 'id' | 'contractAddress' | 'operatorAddress' | 'initializerAddress' | 'metadataCID' | 'metadataContents' | 'minPledgeAmount' | 'fundingDueAt' | 'verdictDueAt' | 'pledgeTokenAddress' | 'state' | 'winner' | 'withdrawnPledgerCount' | 'lastUpdateTime' | 'raisedAmount' | 'withdrawnAmount' | 'balance' | 'pledgerCount' | 'createdAt'>
    & { judge: (
      Pick<EoaRecord, 'id' | 'verdictCount'>
      & { verdictEvents: Array<{ commonGood: Pick<CommonGoodRecord, 'id'> }> }
    ) }
  )> };

export type CommonGoodPageQueryVariables = Exact<{
  id: Scalars['ID'];
  commonGoodId: Scalars['String'];
}>;


export type CommonGoodPageQuery = { commonGoodRecord?: Maybe<(
    Pick<CommonGoodRecord, 'id' | 'contractAddress' | 'operatorAddress' | 'initializerAddress' | 'metadataCID' | 'metadataContents' | 'minPledgeAmount' | 'fundingDueAt' | 'verdictDueAt' | 'pledgeTokenAddress' | 'state' | 'winner' | 'withdrawnPledgerCount' | 'lastUpdateTime' | 'raisedAmount' | 'withdrawnAmount' | 'balance' | 'pledgerCount' | 'createdAt'>
    & { judge: (
      Pick<EoaRecord, 'id' | 'verdictCount'>
      & { verdictEvents: Array<{ commonGood: Pick<CommonGoodRecord, 'id'> }> }
    ), createdEvent: { by: Pick<EoaRecord, 'createdCount' | 'id'> }, verdictEvent?: Maybe<(
      Pick<VerdictEvent, 'success' | 'comment'>
      & { winner: Pick<EoaRecord, 'id'> }
    )> }
  )>, metadataUpdatedEvents: Array<Pick<MetadataUpdatedEvent, 'contents' | 'CID'>>, commonGoodEventRecords: Array<(
    Pick<CommonGoodEventRecord, 'txHash' | 'timestamp'>
    & { created?: Maybe<(
      Pick<CommonGoodCreatedEvent, 'CID'>
      & { by: Pick<EoaRecord, 'createdCount'>, factory: Pick<FactoryRecord, 'id'> }
    )>, pledged?: Maybe<(
      Pick<PledgeEvent, 'amount'>
      & { pledge: Pick<PledgeRecord, 'raised' | 'withdrawnAmount' | 'withdrawn'> }
    )>, withdrew?: Maybe<(
      Pick<PledgeWithdrawnEvent, 'amountWithdrawn'>
      & { pledge: Pick<PledgeRecord, 'raised' | 'withdrawnAmount' | 'withdrawn'> }
    )>, verdict?: Maybe<(
      Pick<VerdictEvent, 'success'>
      & { winner: Pick<EoaRecord, 'id'> }
    )>, fundRaisingTimedOut?: Maybe<{ operator: Pick<EoaRecord, 'pledgeCount' | 'claimedCount' | 'updatedAt' | 'operatorMissedFundraisingCount'> }>, judgementTimedOut?: Maybe<{ judge: Pick<EoaRecord, 'judgeMissedVerdictCount'> }>, claimed?: Maybe<(
      Pick<FundsClaimedEvent, 'amount'>
      & { by: Pick<EoaRecord, 'claimedCount' | 'claimedTotal'> }
    )>, announcement?: Maybe<(
      Pick<AnnouncementEvent, 'message'>
      & { by: Pick<EoaRecord, 'announcementCount'> }
    )>, metadata?: Maybe<(
      Pick<MetadataUpdatedEvent, 'CID' | 'contents'>
      & { by: Pick<EoaRecord, 'updatesCount'> }
    )> }
  )>, pledgeRecords: Array<{ by: Pick<EoaRecord, 'id'> }> };

export type PledgesForAddressQueryVariables = Exact<{
  address: Scalars['String'];
}>;


export type PledgesForAddressQuery = { pledgeRecords: Array<(
    Pick<PledgeRecord, 'id' | 'raised' | 'balance' | 'withdrawnAmount' | 'withdrawCount'>
    & { commonGood: Pick<CommonGoodRecord, 'id'>, events: Array<(
      Pick<PledgeEventRecord, 'timestamp'>
      & { pledged?: Maybe<Pick<PledgeEvent, 'amount'>>, withdrew?: Maybe<Pick<PledgeWithdrawnEvent, 'amountWithdrawn'>> }
    )> }
  )> };

export type RefundPledgeQueryVariables = Exact<{
  id: Scalars['ID'];
}>;


export type RefundPledgeQuery = { pledgeRecord?: Maybe<(
    Pick<PledgeRecord, 'withdrawnAmount'>
    & { by: Pick<EoaRecord, 'id'> }
  )> };


export const CommonGoodListDocument = gql`
    query CommonGoodList {
  commonGoodRecords(orderBy: lastUpdateTime, orderDirection: desc) {
    id
    contractAddress
    judge {
      id
      verdictCount
      verdictEvents {
        commonGood {
          id
        }
      }
    }
    operatorAddress
    initializerAddress
    metadataCID
    metadataContents
    minPledgeAmount
    fundingDueAt
    verdictDueAt
    pledgeTokenAddress
    state
    winner
    withdrawnPledgerCount
    lastUpdateTime
    raisedAmount
    withdrawnAmount
    balance
    pledgerCount
    createdAt
  }
}
    ` as unknown as DocumentNode<CommonGoodListQuery, CommonGoodListQueryVariables>;
export const CommonGoodPageDocument = gql`
    query CommonGoodPage($id: ID!, $commonGoodId: String!) {
  commonGoodRecord(id: $id) {
    id
    contractAddress
    judge {
      id
      verdictCount
      verdictEvents {
        commonGood {
          id
        }
      }
    }
    operatorAddress
    initializerAddress
    metadataCID
    metadataContents
    minPledgeAmount
    fundingDueAt
    verdictDueAt
    pledgeTokenAddress
    state
    winner
    withdrawnPledgerCount
    lastUpdateTime
    raisedAmount
    withdrawnAmount
    balance
    pledgerCount
    createdAt
    createdEvent {
      by {
        createdCount
        id
      }
    }
    verdictEvent {
      success
      comment
      winner {
        id
      }
    }
  }
  metadataUpdatedEvents(
    where: {commonGood: $commonGoodId}
    orderBy: timestamp
    orderDirection: desc
    first: 1
  ) {
    contents
    CID
  }
  commonGoodEventRecords(
    where: {commonGood: $commonGoodId}
    orderBy: timestamp
    orderDirection: desc
    first: 100
  ) {
    txHash
    timestamp
    created {
      by {
        createdCount
      }
      factory {
        id
      }
      CID
    }
    pledged {
      amount
      pledge {
        raised
        withdrawnAmount
        withdrawn
      }
    }
    withdrew {
      amountWithdrawn
      pledge {
        raised
        withdrawnAmount
        withdrawn
      }
    }
    verdict {
      winner {
        id
      }
      success
    }
    fundRaisingTimedOut {
      operator {
        pledgeCount
        claimedCount
        updatedAt
        operatorMissedFundraisingCount
        operatorMissedFundraisingCount
      }
    }
    judgementTimedOut {
      judge {
        judgeMissedVerdictCount
      }
    }
    claimed {
      amount
      by {
        claimedCount
        claimedTotal
      }
    }
    announcement {
      by {
        announcementCount
      }
      message
    }
    metadata {
      CID
      contents
      by {
        updatesCount
      }
    }
  }
  pledgeRecords(
    where: {commonGood: $commonGoodId}
    orderBy: balance
    orderDirection: desc
    first: 10
  ) {
    by {
      id
    }
  }
}
    ` as unknown as DocumentNode<CommonGoodPageQuery, CommonGoodPageQueryVariables>;
export const PledgesForAddressDocument = gql`
    query PledgesForAddress($address: String!) {
  pledgeRecords(where: {by_not_contains_nocase: $address}) {
    id
    raised
    balance
    withdrawnAmount
    withdrawCount
    commonGood {
      id
    }
    events {
      timestamp
      pledged {
        amount
      }
      withdrew {
        amountWithdrawn
      }
    }
  }
}
    ` as unknown as DocumentNode<PledgesForAddressQuery, PledgesForAddressQueryVariables>;
export const RefundPledgeDocument = gql`
    query RefundPledge($id: ID!) {
  pledgeRecord(id: $id) {
    withdrawnAmount
    by {
      id
    }
  }
}
    ` as unknown as DocumentNode<RefundPledgeQuery, RefundPledgeQueryVariables>;





export type Requester<C= {}> = <R, V>(doc: DocumentNode, vars?: V, options?: C) => Promise<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    CommonGoodList(variables?: CommonGoodListQueryVariables, options?: C): Promise<CommonGoodListQuery> {
      return requester<CommonGoodListQuery, CommonGoodListQueryVariables>(CommonGoodListDocument, variables, options);
    },
    CommonGoodPage(variables: CommonGoodPageQueryVariables, options?: C): Promise<CommonGoodPageQuery> {
      return requester<CommonGoodPageQuery, CommonGoodPageQueryVariables>(CommonGoodPageDocument, variables, options);
    },
    PledgesForAddress(variables: PledgesForAddressQueryVariables, options?: C): Promise<PledgesForAddressQuery> {
      return requester<PledgesForAddressQuery, PledgesForAddressQueryVariables>(PledgesForAddressDocument, variables, options);
    },
    RefundPledge(variables: RefundPledgeQueryVariables, options?: C): Promise<RefundPledgeQuery> {
      return requester<RefundPledgeQuery, RefundPledgeQueryVariables>(RefundPledgeDocument, variables, options);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;