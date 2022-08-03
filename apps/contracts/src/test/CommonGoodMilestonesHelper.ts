import { expect } from 'chai';
import type { BigNumber } from 'ethers';
import { ethers } from 'hardhat';
import { SECONDS_IN_DAY, ONE_ETH, ZERO_ETH } from '@commongood/shared/constants';
import { CommonGood, MilestoneStruct } from '@commongood/shared/typechain';

const CID = '0x0000000000000000000000000000000000000000000000000000000000000123';

export function testMilestones(
  commonGood: CommonGood,
  milestones: MilestoneStruct[],
  startDate: BigNumber
) {
  const startDateIndex = startDate;
  milestones.forEach(async (milestone, index) => {
    const cgMilestone = await commonGood.milestones(startDateIndex);
    expect(cgMilestone.CID).to.eq(milestone.CID);
    expect(cgMilestone.index).to.eq(index);
    expect(cgMilestone.duration).to.eq(milestone.duration);
    expect(cgMilestone.fundReleaseAmount).to.eq(milestone.fundReleaseAmount);
    expect(cgMilestone.minRaisedAmount).to.eq(milestone.minRaisedAmount);
    startDateIndex.add(cgMilestone.duration);
  });
}

export function getMilestoneEndDate(milestones: MilestoneStruct[], startDate: BigNumber) {
  return milestones.reduce(
    (amount, milestone) => {
      return  amount.add(milestone.duration);
    },
    startDate
  )
}
interface CreateMilestonesOptions {
  count: number;
  duration?: ((index: number) => BigNumber) | number;
  incrementMinRaisedAmount?(number: BigNumber): BigNumber;
  fundReleaseAmount?: ((index: number) => BigNumber) | BigNumber;
}

export function createMilestones({
  count,
  duration = SECONDS_IN_DAY,
  incrementMinRaisedAmount = (amount) => amount.add(ONE_ETH),
  fundReleaseAmount = ethers.utils.parseUnits('10', 'finney'),
}: CreateMilestonesOptions) {
  let minRaisedAmount = ZERO_ETH;
  const array: MilestoneStruct[] = [];
  for (let index = 0; index < count; index++) {
    minRaisedAmount = incrementMinRaisedAmount(minRaisedAmount);
    array.push(
      {
        index,
        CID,
        duration:
          typeof duration === 'function'
            ? duration(index).toString()
            : ethers.BigNumber.from(duration).toString(),
        fundReleaseAmount:
          typeof fundReleaseAmount === 'function'
            ? fundReleaseAmount(index).toString()
            : ethers.BigNumber.from(fundReleaseAmount).toString(),
        minRaisedAmount: minRaisedAmount.toString(),
      }
    )
    ;
  }
  return array;
}
