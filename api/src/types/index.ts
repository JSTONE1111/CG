export interface CGGetRequest {
    adress: string,                  // CG Contract address
};

export interface UserInfo {
    address: string,
    info: string
}
export interface CGMetadata {
    title: string;
    description: string;
    objectives: string;
    judgeInfo?: UserInfo[];
    projectChannel?: string;
    createdAt?: number; // date
};
export interface CGContractData {
    status: string,
    judge: string,
    processDueTime: number,         // Unix time
    minPledge: number,
    minPledgeDueTime: number,       // Unix time
    totalPledge: number,
    initialiser: string
};

export declare type CGGetResponse = CGContractData & { metadata: CGMetadata };

export interface CGCreateRequest {
    owner: string,
    judge: string,                  // Judge address
    processDueTime: Date,           // Final time for the process
    minPledgeDueTime: Date,         // Time to reach minimal pledge
    minPledge: number,              // Minimal pledge required for execution
    pledgeTokenAmount: number,      // Amount of pledge tokens allocated (by owner)
    conditionDataId: string         // Completion conditions (as IPFS content identifier)
    metadata: CGMetadata
};

export interface CGCreateResponse {
    initialiser: string,
    newCommonGood: string,
    conditionDataId: string,
    pledgeTokenAddress: string
};

export enum CGCaseType {
    JUDGE_SUCCESS = "verdict",
    ABORT = "abort"
};

export enum CGCaseStatus {
    OPEN = "open",
    ACCEPTED = "accepted",
    REJECTED = "rejected"
};

export interface CGJudgement {
    id?: string,
    judgeAddress: string,
    caseType: CGCaseType,
    contractAddress: string,
    status?: CGCaseStatus,
    approveTx?: string,
    rejectTx?: string,
    createdAt?: number
}