export interface CGCreateRequest {
    judge: string,
    processDueTime: Date,
    minPledgeDueTime: Date,
    minPledge: number,
    pledgeTokenAmount: number
};

export interface CGCreateResponse {
};
