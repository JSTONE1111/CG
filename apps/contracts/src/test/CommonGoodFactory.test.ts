import { expect } from 'chai';
import hre, { ethers } from 'hardhat';
import {
  test_deployCommonGoodFactory,
  test_deployPledgeToken,
} from './CommonGoodTestHelper';
import { getHardhatSigners } from '@commongood/shared/hardhat';
import { CID, contents, SECONDS_IN_DAY } from '../constants';

async function test_setupCommonGoodFactoryDeployEnvironment() {
  const accounts = await getHardhatSigners(hre);
  const timestamp = (await ethers.provider.getBlock('latest')).timestamp;
  const pledgeToken = await test_deployPledgeToken(
    accounts.deployer,
    '10000000'
  );
  const commonGoodFactory = await test_deployCommonGoodFactory();
  return {
    accounts,
    timestamp,
    pledgeToken,
    commonGoodFactory,
  };
}

describe('CommonGoodFactory', () => {
  let deployEnv: Awaited<
    ReturnType<typeof test_setupCommonGoodFactoryDeployEnvironment>
  >;

  beforeEach(async () => {
    deployEnv = await test_setupCommonGoodFactoryDeployEnvironment();
  });

  it('fails deploying on InvalidMinPledgeDueTime', async () => {
    const { accounts, timestamp, pledgeToken, commonGoodFactory } = deployEnv;

    const fundRaisingDue = ethers.BigNumber.from(timestamp).add(1);

    await expect(
      commonGoodFactory.createCommonGood(
        accounts.judge.address,
        accounts.operator.address,
        '1000000',
        fundRaisingDue,
        fundRaisingDue,
        pledgeToken.address,
        {
          CID,
          contents
        }
      )
    ).to.revertedWith('InvalidMinPledgeDueTime');
  });
  it('fails deploying on InvalidProcessDueTime', async () => {
    const { accounts, timestamp, pledgeToken, commonGoodFactory } = deployEnv;
    const fundRaisingDue = ethers.BigNumber.from(timestamp).add(
      SECONDS_IN_DAY + 10000
    );
    const verdictDue = ethers.BigNumber.from(fundRaisingDue).add(
      SECONDS_IN_DAY - 1
    );
    await expect(
      commonGoodFactory.createCommonGood(
        accounts.deployer.address,
        accounts.operator.address,
        '1000000',
        fundRaisingDue,
        verdictDue,
        pledgeToken.address,
        {CID,contents}
      )
    ).to.revertedWith('InvalidProcessDueTime');
  });

  it('succeeds deploying with time points spread a day away', async () => {
    const { accounts, timestamp, pledgeToken, commonGoodFactory } = deployEnv;
    const fundRaisingDue = ethers.BigNumber.from(timestamp).add(
      SECONDS_IN_DAY + 1000
    );
    const verdictDue = ethers.BigNumber.from(fundRaisingDue).add(
      SECONDS_IN_DAY + 1100000000
    );
    await expect(
      commonGoodFactory.createCommonGood(
        accounts.deployer.address,
        accounts.operator.address,
        '1000000',
        fundRaisingDue,
        verdictDue,
        pledgeToken.address,
        {CID,contents}
      )
    ).to.emit(commonGoodFactory, 'CommonGoodCreated');
  });
});
