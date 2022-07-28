import { BigNumberish, BigNumber } from 'ethers';
import type { ContractTransaction } from 'ethers';
import hre, { ethers } from 'hardhat';
import {
  CommonGood,
  CommonGoodFactory__factory,
  CommonGoodFactory,
  CommonGood__factory,
  CommonGoodCreatedEvent,
  MilestoneStruct,
} from '@commongood/shared/typechain';
import {
  getHardhatSigners,
  THardhatAccounts,
} from '@commongood/shared/hardhat';
import { MINUTE, CID, contents } from '../constants';
import { createMilestones } from './CommonGoodMilestonesHelper';

export async function test_setupCommonGoodFactoryDeployEnvironment() {
  const accounts = await getHardhatSigners(hre);
  const timestamp = ethers.BigNumber.from(
    (await ethers.provider.getBlock('latest')).timestamp
  );

  const test_deployCommonGoodFactory = async () => {
    const commonGoodFactoryDeployer =
      await ethers.getContractFactory<CommonGoodFactory__factory>(
        'CommonGoodFactory'
      );
    const commonGoodDeployer =
      await ethers.getContractFactory<CommonGood__factory>('CommonGood');

    const commonGoodMaster = await commonGoodDeployer.deploy(); // deploy common good master implementation
    return {
      commonGoodFactory: await commonGoodFactoryDeployer.deploy(
        commonGoodMaster.address
      ),
      commonGoodDeployer,
    };
  };
  return {
    accounts,
    timestamp,
    ...(await test_deployCommonGoodFactory()),
  };
}

export const extractCreationEvent = async (
  tx: ContractTransaction
): Promise<CommonGoodCreatedEvent | undefined> => {
  const receipt = await tx.wait();
  return receipt.events?.find(
    (e) => e.event === 'CommonGoodCreated'
  ) as CommonGoodCreatedEvent;
};

export const parseCreateCommonGoodTransaction = async (
  tx: ContractTransaction,
  deployer: CommonGood__factory
) => {
  const event = await extractCreationEvent(tx);
  return {
    tx,
    event,
    commonGood: deployer.attach(event!.args[1]),
  };
};

export const test_deployCommonGoodContract = async (
  {
    commonGoodDeployer,
    commonGoodFactory,
  }: Pick<
    Awaited<ReturnType<typeof test_setupCommonGoodFactoryDeployEnvironment>>,
    'commonGoodDeployer' | 'commonGoodFactory'
  >,
  ...arg: Parameters<CommonGoodFactory['functions']['createCommonGood']>
) => {
  return await parseCreateCommonGoodTransaction(
    await commonGoodFactory.createCommonGood(...arg),
    commonGoodDeployer
  );
};

export class CommonGoodTestHelper {
  static initialize = async (
    createMilestoneParams: Parameters<typeof createMilestones>
  ) => {
    const milestones = createMilestones(...createMilestoneParams);
    const { accounts, timestamp, commonGoodFactory, commonGoodDeployer } =
      await test_setupCommonGoodFactoryDeployEnvironment();
    const startDate = timestamp;
    return new CommonGoodTestHelper(
      accounts,
      (
        await test_deployCommonGoodContract(
          { commonGoodFactory, commonGoodDeployer },
          {
            adminAddresses: [accounts.deployer.address, accounts.team.address],
            // judgeAddress: accounts.judge.address,
            teamAddress: accounts.team.address,
            startDate,
            milestones,
          },
          {
            CID,
            contents,
          }
        )
      ).commonGood,
      startDate,
      milestones
    );
  };

  accounts: THardhatAccounts;
  commonGood: CommonGood;
  startDate: BigNumber;
  milestones: MilestoneStruct[];

  private constructor(
    accounts: THardhatAccounts,
    commonGood: CommonGood,
    startDate: BigNumber,
    milestones: MilestoneStruct[]
  ) {
    this.accounts = accounts;
    this.commonGood = commonGood;
    this.startDate = startDate;
    this.milestones = milestones;
  }

  transfer = async (account: keyof THardhatAccounts, amount: BigNumberish) =>
    await this.accounts.deployer.sendTransaction({
      to: this.accounts[account].address,
      value: amount,
    });

  balanceOf = async (account: keyof THardhatAccounts) =>
    await this.accounts[account].getBalance();

  transferMany = async (
    entries: Array<[keyof THardhatAccounts, BigNumberish]>
  ) =>
    await Promise.all(
      entries.map(async ([to, amount]) => await this.transfer(to, amount))
    );

  balanceOfMany = async (entries: Array<keyof THardhatAccounts>) =>
    await Promise.all(entries.map(this.balanceOf));

  pledge = async (
    account: keyof THardhatAccounts,
    amount: BigNumberish,
    comment: string
  ) =>
    await this.commonGood
      .connect(this.accounts[account])
      .pledge(comment, { value: amount });

  getPledges = async (account: keyof THardhatAccounts) =>
    await this.commonGood.pledges(this.accounts[account].address);

  getContractBalance = () => this.commonGood.balance();

  withdrawPledge = async (account: keyof THardhatAccounts) =>
    await this.commonGood.connect(this.accounts[account]).withdrawPledge({
      from: this.accounts[account].address,
    });

  // judgeReject = async (comment: string) =>
  //   await this.commonGood.judgeReject(comment);

  claim = async (winner: keyof THardhatAccounts) =>
    await this.commonGood.connect(this.accounts[winner]).claim();

  get lastMilestone() {
    return this.milestones[this.milestones.length - 1];
  }
  claimableAmountAtMilestone(milestoneIndex: number) {
    if (milestoneIndex == this.milestones.length) {
      throw new Error(
        'Claimable amount at end of last milestone is the total amount raised'
      );
    }
    if (milestoneIndex >= this.milestones.length) {
      throw new Error('index out of bound: ' + milestoneIndex);
    }
    return this.milestones
      .slice(0, milestoneIndex + 1)
      .reduce((amount, milestone) => {
        return amount.add(milestone.fundReleaseAmount);
      }, ethers.BigNumber.from(0));
  }
  milestoneStartDate(index: number) {
    if (index < this.milestones.length) {
      return this.milestones
        .slice(0, index)
        .reduce(
          (acc, milestone) => acc.add(milestone.duration),
          this.startDate
        );
    }
    throw new Error('Index out of bound: ' + index);
  }
  milestoneEndDate(index: number) {
    if (index < this.milestones.length) {
      return this.milestones
        .slice(0, index + 1)
        .reduce(
          (acc, milestone) => acc.add(milestone.duration),
          this.startDate
        );
    }
    throw new Error('Index out of bound: ' + index);
  }
  timeMachine = async (
    time:
      | 'endDate'
      | 'reset'
      | { milestoneIndex: number; type: 'EndDate' | 'StartDate' },
    add = MINUTE
  ) => {
    let blockTimestamp = 0;
    if (typeof time === 'string') {
      switch (time) {
        case 'endDate': {
          const lastMilestoneEndDate =
            await this.commonGood.lastMilestoneEndDate();
          blockTimestamp = lastMilestoneEndDate.add(add).toNumber();
          break;
        }
        case 'reset': {
          blockTimestamp = this.startDate.toNumber();
        }
      }
    } else {
      switch (time.type) {
        case 'EndDate': {
          blockTimestamp = this.milestoneEndDate(time.milestoneIndex)
            .add(add)
            .toNumber();
          break;
        }
        case 'StartDate': {
          blockTimestamp = this.milestoneStartDate(time.milestoneIndex)
            .add(add)
            .toNumber();
          break;
        }
      }
    }
    if (blockTimestamp) {
      await ethers.provider.send('evm_setNextBlockTimestamp', [blockTimestamp]);
    }
  };
}
