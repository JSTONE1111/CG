// TODO - this should be shared with server code. At least make sure that types are compatible!
export interface UserInfo {
  address: string;
  info: string;
  email?: string;
  personalLink?: string;
  signature?: string;
}
export interface CGMetadata {
  title: string;
  description: string;
  objectives: string;
  suggestedPledgeAmounts?: string[];
  initiatorInfo?: string;
  judgesInfo?: UserInfo[];
  projectChannel?: string;
  createdAt?: number; // date
}
export interface CGContractData {
  status: string;
  judge: string;
  processDueTime: number; // Unix time
  minPledge: number;
  minPledgeDueTime: number; // Unix time
  totalPledge: number;
  initialiser: string;
  pledgeToken: {
    address: string;
    symbol: string;
    decimals: number;
  };
}

export declare type CGGetResponse = CGContractData & { metadata: CGMetadata };

export enum CGCaseType {
  JUDGE_SUCCESS = 'verdict',
  ABORT = 'abort',
}

export enum CGCaseStatus {
  OPEN = 'open',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
}
export interface CGJudgement {
  id?: string;
  judgeAddress: string;
  caseType: CGCaseType;
  contractAddress: string;
  status?: CGCaseStatus;
  approveTx?: string;
  rejectTx?: string;
  createdAt?: number;
}
