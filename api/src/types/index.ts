export interface CGCreateRequest {
    judge: string,                  // Judge address
    processDueTime: Date,           // Final time for the process
    minPledgeDueTime: Date,         // Time to reach minimal pledge
    minPledge: number,              // Minimal pledge required for execution
    pledgeTokenAmount: number,      // Amount of pledge tokens allocated (by owner)
    conditionDataId: string         // Completion conditions (as IPFS content identifier)
};

export interface CGCreateResponse {
};
