import { BigNumber } from 'ethers';

export function getPercentPledge(record: {
  minPledge: BigNumber;
  totalPledge: BigNumber;
}) {
  return record.minPledge.eq(0)
    ? 100
    : record.totalPledge.mul(100).div(record.minPledge).toNumber();
}
