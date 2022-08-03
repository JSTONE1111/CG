import { SECONDS_IN_DAY, ONE_ETH } from '@commongood/shared/constants';
import { expect } from 'chai';
import { ethers } from 'hardhat';
import {
  parseCreateCommonGoodTransaction,
  test_setupCommonGoodFactoryDeployEnvironment,
} from './CommonGoodTestHelper';
import {
  createMilestones,
  getMilestoneEndDate,
  testMilestones,
} from './CommonGoodMilestonesHelper';
import { CommonGoodContractStatus } from './types';

export const CID =
  '0x0000000000000000000000000000000000000000000000000000000000000123';
export const contents = 'test 1234';


describe('creating new Common Good', () => {
  let deployEnv: Awaited<
    ReturnType<typeof test_setupCommonGoodFactoryDeployEnvironment>
  >;

  beforeEach(async () => {
    deployEnv = await test_setupCommonGoodFactoryDeployEnvironment();
  });

  it('reverts if there are no milestones', async () => {
    const { accounts, commonGoodFactory, timestamp } = deployEnv;
    await expect(
      commonGoodFactory.createCommonGood(
        {
          startDate: timestamp,
          adminAddresses: [accounts.deployer.address, accounts.team.address],
          // judgeAddress: accounts.judge.address,
          milestones: [],
          teamAddress: accounts.team.address,
        },
        {
          CID,
          contents,
        }
      )
    ).to.revertedWith('NoMilestones');
  });
  it('reverts if there are more than 10 milestones', async () => {
    const { accounts, commonGoodFactory, timestamp } = deployEnv;
    await expect(
      commonGoodFactory.createCommonGood(
        {
          startDate: timestamp,
          adminAddresses: [accounts.deployer.address, accounts.team.address],
          teamAddress: accounts.team.address,
          milestones: createMilestones({
            count: 11,
          }),
        },
        {
          CID,
          contents,
        }
      )
    ).to.revertedWith('TooManyMilestones');
  });
  it('reverts if there are no admin addresses', async () => {
    const { accounts, commonGoodFactory, timestamp } = deployEnv;
    await expect(
      commonGoodFactory.createCommonGood(
        {
          startDate: timestamp,
          adminAddresses: [],
          teamAddress: accounts.team.address,
          milestones: createMilestones({
            count: 2,
          }),
        },
        {
          CID,
          contents,
        }
      )
    ).to.revertedWith('ZeroAdminAddresses');
  });
  it('reverts if milestone duration is below a day', async () => {
    const { accounts, commonGoodFactory, timestamp } = deployEnv;
    await expect(
      commonGoodFactory.createCommonGood(
        {
          startDate: timestamp,
          adminAddresses: [accounts.team.address],
          teamAddress: accounts.team.address,
          milestones: createMilestones({
            count: 2,
            duration: SECONDS_IN_DAY - 1,
          }),
        },
        {
          CID,
          contents,
        }
      )
    ).to.revertedWith('MilestoneDurationMustBeBigger');
  });
  it('reverts if startDate is in the past', async () => {
    const { accounts, commonGoodFactory, timestamp } = deployEnv;
    await expect(
      commonGoodFactory.createCommonGood(
        {
          startDate: timestamp.sub(ethers.BigNumber.from(SECONDS_IN_DAY)),
          adminAddresses: [accounts.team.address],
          teamAddress: accounts.team.address,
          milestones: createMilestones({
            count: 2,
          }),
        },
        {
          CID,
          contents,
        }
      )
    ).to.revertedWith('StartDateInThePast');
  });
  it('reverts if milestone min raised amount does not increment', async () => {
    const { accounts, commonGoodFactory, timestamp } = deployEnv;
    await expect(
      commonGoodFactory.createCommonGood(
        {
          startDate: timestamp,
          adminAddresses: [accounts.team.address],
          teamAddress: accounts.team.address,
          milestones: createMilestones({
            count: 2,
            incrementMinRaisedAmount: (amount) => amount,
            fundReleaseAmount: () => ethers.BigNumber.from('0'),
          }),
        },
        {
          CID,
          contents,
        }
      )
    ).to.revertedWith('MilestoneMinRaisedAmountMustBeBigger');
  });
  it('reverts if milestone fund release amount is not lower than min balance', async () => {
    const { accounts, commonGoodFactory, timestamp } = deployEnv;
    await expect(
      commonGoodFactory.createCommonGood(
        {
          startDate: timestamp,
          adminAddresses: [accounts.team.address],
          teamAddress: accounts.team.address,
          milestones: createMilestones({
            count: 2,
            incrementMinRaisedAmount: (amount) => amount.add(ONE_ETH),
            fundReleaseAmount: (index) => {
              if(index === 0) {
                return ONE_ETH.add(ethers.BigNumber.from('1'))
              }
              return ONE_ETH;
            },
          }),
        },
        {
          CID,
          contents,
        }
      )
    ).to.revertedWith('MilestoneFundReleaseAmountMustBeLower');
  });
  it('succeeds with valid milestones and assigns values correctly', async () => {
    const { accounts, commonGoodFactory, timestamp, commonGoodDeployer } =
      deployEnv;
    const metadata = {
      CID,
      contents,
    };
    const startDate = timestamp;
    const adminAddresses = [accounts.deployer.address, accounts.team.address];
    const teamAddress = accounts.team.address;
    const milestones = createMilestones({
      count: 2,
      duration: SECONDS_IN_DAY + 10000,
      incrementMinRaisedAmount: (amount) => amount.add(ONE_ETH),
      fundReleaseAmount: ethers.utils.parseUnits('10', 'finney'),
    });
    const { tx, commonGood } = await parseCreateCommonGoodTransaction(
      await commonGoodFactory.createCommonGood(
        {
          milestones,
          adminAddresses,
          // judgeAddress,
          teamAddress,
          startDate,
        },
        metadata
      ),
      commonGoodDeployer
    );

    // { commonGoodFactory, commonGoodDeployer },
    expect(tx)
      .to.emit(commonGoodFactory, 'CommonGoodCreated')
      .withArgs([accounts.deployer.address, commonGood.address, startDate]);

    testMilestones(commonGood, milestones, startDate);

    expect(await commonGood.status()).to.eq(CommonGoodContractStatus.ACTIVE);
    expect(await commonGood.lastMilestoneEndDate()).to.eq(
      getMilestoneEndDate(milestones, startDate)
    );

    // expect(await commonGood.judgeAddress()).to.eq(judgeAddress);
    adminAddresses.forEach(async (adminAddress, index) => {
      expect(await commonGood.adminAddresses(index)).to.eq(adminAddress);
    });
    expect(await commonGood.teamAddress()).to.eq(teamAddress);
    expect(await commonGood.currentMilestoneStartDate()).to.eq(startDate);
  });
});
