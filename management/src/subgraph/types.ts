export interface PledgeCG {
  id: string;
  pledger: string;
  amount: number;
}
export interface CommonGood {
  id: string;
  contractAddress: string;
  initialiser: string;
  judge: string;
  contentId: string;
  minPledge: number;
  minPledgeDueTime: number;
  processDueTime: number;
  pledgeToken: string;
  status: string;
  totalPledge: number;
  pledges: PledgeCG[];
  winner: string;
  lastUpdateTime: number;
}

export interface WithFactoryId {
  factoryId: string;
}

export interface Factory {
  count: number;
  id: string;
  commonGoods: CommonGood[];
}
