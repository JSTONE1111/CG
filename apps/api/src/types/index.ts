export interface CGGetRequest {
  adress: string; // CG Contract address
}

export interface UserInfo {
  address: string;
  info: string;
  email?: string;
  personalLink?: string;
  signature: string;
}
export interface CGMetadata {
  title: string;
  description: string;
  objectives: string;
  initiatorInfo?: string;
  judgesInfo?: UserInfo[];
  suggestedPledgeAmounts?: string[];
  projectChannel?: string;
  createdAt?: number; // date
}
export interface PledgeToken {
  address: string;
  symbol: string;
  decimals: number;
}
export interface CGContractData {
  status: number;
  judge: string;
  processDueTime: number; // Unix time
  minPledge: number;
  minPledgeDueTime: number; // Unix time
  totalPledge: number;
  initialiser: string;
  pledgeToken: PledgeToken;
}

export declare type CGGetResponse = CGContractData & {
  metadata: CGMetadata | null;
};

export interface CGCreateRequest {
  address: string;
  metadata: CGMetadata;
}

export interface CGCreateResponse {
  initialiser: string;
  newCommonGood: string;
  conditionDataId: string;
  pledgeTokenAddress: string;
}

export enum CGCaseType {
  JUDGE_SUCCESS = 'verdict',
  ABORT = 'abort',
}

export enum CGCaseStatus {
  OPEN = 'open',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
}

export interface CGJudgment {
  id?: string;
  judgeAddress: string;
  caseType: CGCaseType;
  contractAddress: string;
  status?: CGCaseStatus;
  approveTx?: string;
  rejectTx?: string;
  createdAt?: number;
}

export interface PledgeData {
  commonGood: string;
  pledger: string;
  amount: string;
  comment: string;
}

export interface PledgeCreateRequest {
  comment: string;
  amount: string;
  pledger: string;
}
