import { BigNumberish, BigNumber } from 'ethers';
import hre, { ethers } from 'hardhat';
import { SignerWithAddress } from '@nomiclabs/hardhat-ethers/signers';
import {
  CommonGood,
  CommonGoodFactory__factory,
  CommonGoodFactory,
  CommonGood__factory,
  PledgeToken,
  PledgeToken__factory,
  CommonGoodCreatedEvent
} from '@commongood/shared/typechain';
import { getHardhatSigners, THardhatAccounts } from '@commongood/shared/hardhat';
import type { ZeroAddress } from '@commongood/shared/schema';
import { MINUTE, SECONDS_IN_DAY } from '../constants'

export const CID =
  '0x0000000000000000000000000000000000000000000000000000000000000123';
export const contents =
  'test 1234';

export const test_deployCommonGoodFactory = async () => {
  const commonGoodFactoryDeployer =
    await ethers.getContractFactory<CommonGoodFactory__factory>(
      'CommonGoodFactory'
    );
  const commonGoodDeployer =
    await ethers.getContractFactory<CommonGood__factory>('CommonGood');

  const commonGoodMaster = await commonGoodDeployer.deploy(); // deploy common good master implementation
  return await commonGoodFactoryDeployer.deploy(commonGoodMaster.address);
};

export const test_deployCommonGoodContract = async (
  ...arg: Parameters<CommonGoodFactory['functions']['createCommonGood']>
) => {
  const commonGoodFactoryDeployer =
    await ethers.getContractFactory<CommonGoodFactory__factory>(
      'CommonGoodFactory'
    );
  const commonGoodDeployer =
    await ethers.getContractFactory<CommonGood__factory>('CommonGood');

  const commonGoodMaster = await commonGoodDeployer.deploy(); // deploy common good master implementation
  const commonGoodFactory = await commonGoodFactoryDeployer.deploy(
    commonGoodMaster.address
  );
  const commonGoodCreationTx = await commonGoodFactory.createCommonGood(...arg);
  const commonGoodCreationReceipt = await commonGoodCreationTx.wait();
  const event = commonGoodCreationReceipt.events?.find(
    (e) => e.event === 'CommonGoodCreated'
  ) as CommonGoodCreatedEvent;

  return commonGoodDeployer.attach(event.args[1]);
};

export const test_deployPledgeToken = async (
  owner: SignerWithAddress,
  supply: BigNumberish = '10000'
): Promise<PledgeToken> => {
  const pledgeTokenDeployer =
    await ethers.getContractFactory<PledgeToken__factory>('PledgeToken');
  return await pledgeTokenDeployer.deploy(supply, owner.address);
};

export class CommonGoodTestHelper {
  static initialize = async (
    minPledgeTimeDuration = SECONDS_IN_DAY + 5 * MINUTE,
    processTimeDuration = SECONDS_IN_DAY + 5 * MINUTE,
    minPledge = BigNumber.from(1_000_000)
  ) => {
    const accounts = await getHardhatSigners(hre);
    const timestamp = BigNumber.from(
      (await ethers.provider.getBlock('latest')).timestamp
    );
    const pledgeToken = await test_deployPledgeToken(
      accounts.deployer,
      '10000000'
    );
    const fundRaisingDue = timestamp.add(minPledgeTimeDuration);
    const verdictDue = BigNumber.from(fundRaisingDue).add(processTimeDuration);
    return new CommonGoodTestHelper(
      accounts,
      pledgeToken,
      await test_deployCommonGoodContract(
        accounts.judge.address,
        accounts.operator.address,
        minPledge,
        fundRaisingDue,
        verdictDue,
        pledgeToken.address, {
          CID,
          contents
        }
      ),
      timestamp,
      fundRaisingDue,
      verdictDue,
      minPledge
    );
  };

  accounts: THardhatAccounts;
  pledgeToken: PledgeToken;
  commonGood: CommonGood;
  timestamp: BigNumber;
  fundRaisingDue: BigNumber;
  verdictDue: BigNumber;
  minPledge: BigNumber;

  private constructor(
    accounts: THardhatAccounts,
    pledgeToken: PledgeToken,
    commonGood: CommonGood,
    timestamp: BigNumber,
    fundRaisingDue: BigNumber,
    verdictDue: BigNumber,
    minPledge: BigNumber
  ) {
    this.accounts = accounts;
    this.pledgeToken = pledgeToken;
    this.commonGood = commonGood;
    this.fundRaisingDue = fundRaisingDue;
    this.verdictDue = verdictDue;
    this.minPledge = minPledge;
    this.timestamp = timestamp;
  }

  transfer = async (account: keyof THardhatAccounts, amount: BigNumberish) =>
    await this.pledgeToken.transfer(this.accounts[account].address, amount);

  balanceOf = async (account: keyof THardhatAccounts) =>
    await this.pledgeToken.balanceOf(this.accounts[account].address, {
      from: this.accounts.deployer.address,
    });

  transferMany = async (
    entries: Array<[keyof THardhatAccounts, BigNumberish]>
  ) =>
    await Promise.all(
      entries.map(async ([to, amount]) => await this.transfer(to, amount))
    );

  balanceOfMany = async (entries: Array<keyof THardhatAccounts>) =>
    await Promise.all(entries.map(this.balanceOf));

  pledge = async (account: keyof THardhatAccounts, amount: BigNumberish, comment: string) => {
    const from = this.accounts[account].address;
    await this.pledgeToken
      .connect(this.accounts[account])
      .approve(this.commonGood.address, amount, { from });
    return await this.commonGood.connect(this.accounts[account]).pledge(amount, comment);
  };

  getPledges = async (account: keyof THardhatAccounts) =>
    await this.commonGood.pledges(this.accounts[account].address);

  getContractTotal = async () => this.commonGood.totalPledge();

  withdrawPledge = async (account: keyof THardhatAccounts) =>
    await this.commonGood.connect(this.accounts[account]).withdrawPledge({
      from: this.accounts[account].address,
    });

  judgeVerdict = async (winner: keyof THardhatAccounts | ZeroAddress, comment: string) =>
    await this.commonGood.judgeVerdict(
      winner === '0x' ? winner : this.accounts[winner].address,
      comment,
    );

  claim = async (winner: keyof THardhatAccounts) =>
    await this.commonGood.connect(this.accounts[winner]).claim();

  // timeMachineReset = async () => {

  //   await ethers.provider.send('evm_setNextBlockTimestamp', [
  //     this.timestamp.toNumber(),
  //   ]);
  // };

  timeMachine = async (
    time: 'fundingDueAt' | 'verdictDueAt' | 'back',
    addSub = SECONDS_IN_DAY
  ) => {
    switch (time) {
      case 'fundingDueAt': {
        const fundingDueAt = await this.commonGood.fundingDueAt();
        await ethers.provider.send('evm_setNextBlockTimestamp', [
          fundingDueAt.add(addSub).toNumber(),
        ]);
      }
      case 'verdictDueAt': {
        const verdictDueAt = await this.commonGood.verdictDueAt();
        await ethers.provider.send('evm_setNextBlockTimestamp', [
          verdictDueAt.add(addSub).toNumber(),
        ]);
      }
    }
  };
}
