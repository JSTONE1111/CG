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
import { MINUTE, ZERO_ETH } from '@commongood/shared/constants';
import { createMilestones } from './CommonGoodMilestonesHelper';


const CID = '0x0000000000000000000000000000000000000000000000000000000000000123';
const contents = 'this is a test';

export const END_DATE = 'EndDate';
export const START_DATE = 'StartDate';
export const RESET = 'reset';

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
            milestones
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

  claim = async (by: keyof THardhatAccounts) =>
    await this.commonGood.connect(this.accounts[by]).claim();

  get lastMilestone() {
    return this.milestones[this.milestones.length - 1];
  }
  claimableAmountAtMilestone(milestoneIndex: number | 'last') {
    if (milestoneIndex === this.milestones.length) {
      throw new Error(
        'Claimable amount at end of last milestone is the total amount raised'
      );
    }
    if (milestoneIndex >= this.milestones.length) {
      throw new Error('index out of bound: ' + milestoneIndex);
    }
    if (typeof milestoneIndex === 'number') {
      return this.milestones
        .slice(0, milestoneIndex + 1)
        .reduce((amount, milestone) => {
          return amount.add(milestone.fundReleaseAmount);
        }, ZERO_ETH);
    } else {
      return this.lastMilestone.minRaisedAmount;
    }
  }

  milestoneStartDate(milestoneIndex: number) {
    if (milestoneIndex < this.milestones.length) {
      return this.milestones
        .slice(0, milestoneIndex)
        .reduce(
          (acc, milestone) => acc.add(milestone.duration),
          this.startDate
        );
    }
    throw new Error('Index out of bound: ' + milestoneIndex);
  }
  milestoneEndDate(milestoneIndex: number) {
    if (milestoneIndex < this.milestones.length) {
      return this.milestones
        .slice(0, milestoneIndex + 1)
        .reduce(
          (acc, milestone) => acc.add(milestone.duration),
          this.startDate
        );
    }
    throw new Error('Index out of bound: ' + milestoneIndex);
  }
  claimableByMilestone(
    milestoneIndex: number,
    startAt: number = 0,
    time: typeof END_DATE | typeof START_DATE = END_DATE
  ) {
    if (
      milestoneIndex < this.milestones.length - 1 ||
      startAt < milestoneIndex ||
      startAt > 0
    ) {
      return this.milestones
        .slice(
          0,
          time === END_DATE ? milestoneIndex : Math.min(0, milestoneIndex - 1)
        )
        .reduce(
          (sum, milestone, index) => sum.add(milestone.fundReleaseAmount),
          ZERO_ETH
        );
    }
    throw new Error(
      'Indices out of bound: ' + milestoneIndex + ' startAt: ' + startAt
    );
  }
  timeMachine = async (
    time:
      | typeof END_DATE
      | typeof RESET
      | { milestoneIndex: number; type: typeof END_DATE | typeof START_DATE },
    add = MINUTE
  ) => {
    let blockTimestamp = 0;
    if (typeof time === 'string') {
      switch (time) {
        case END_DATE: {
          const lastMilestoneEndDate =
            await this.commonGood.lastMilestoneEndDate();
          blockTimestamp = lastMilestoneEndDate.add(add).toNumber();
          break;
        }
        case RESET: {
          blockTimestamp = this.startDate.toNumber();
        }
      }
    } else {
      switch (time.type) {
        case END_DATE: {
          blockTimestamp = this.milestoneEndDate(time.milestoneIndex)
            .add(add)
            .toNumber();
          break;
        }
        case START_DATE: {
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
