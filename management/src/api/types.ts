// TODO - this should be shared with server & client code. At least make sure that types are compatible!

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

export interface CGCreateRequest {
    address: string,
    metadata: CGMetadata
};

export interface CGCreateData {
    owner: string,
    judge: string,                  // Judge address
    processDueTime: number,           // Final time for the process
    minPledgeDueTime: number,         // Time to reach minimal pledge
    minPledge: number,              // Minimal pledge required for execution
    pledgeToken: string,            // Pledge token address // TODO - MOVE to Metadata
    conditionDataId: string         // Completion conditions (as IPFS content identifier)
    metadata: CGMetadata
};

export interface CGContractData {
    status: string;
    judge: string;
    processDueTime: number; // Unix time
    minPledge: number;
    minPledgeDueTime: number; // Unix time
    totalPledge: number;
    initialiser: string;
  }
  
  export declare type CGGetResponse = CGContractData & { metadata: CGMetadata };
  