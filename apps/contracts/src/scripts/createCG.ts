import { SECONDS_IN_DAY } from './../constants/index';
import { deployCommonGoodContract } from '@commongood/contracts';
import { BigNumber } from 'ethers';
import { ethers } from 'hardhat';
// import { getBytes32FromIpfsHash } from '@commongood/shared/ipfs';

const commonGoodFactoryAddress = '0x2ceAcF0Bd911DfAB49d58d54162119dbB0D97935';
const pledgeTokenAddress = '0x01BE23585060835E02B77ef475b0Cc51aA1e0709';

async function main() {
  const [deployer] = await ethers.getSigners();
  const network = await ethers.provider.getNetwork();

  const timestamp = BigNumber.from(
    (await ethers.provider.getBlock('latest')).timestamp
  );

  const minPledgeTimeDuration = 10 * SECONDS_IN_DAY;
  const processTimeDuration = 100 * SECONDS_IN_DAY;

  const fundRaisingDue = timestamp.add(minPledgeTimeDuration);
  const verdictDue = BigNumber.from(fundRaisingDue).add(processTimeDuration);

  console.log({ deployer });

  return await deployCommonGoodContract(deployer, commonGoodFactoryAddress, [
    // _judge: string,
    deployer.address,
    deployer.address,
    '100000',
    fundRaisingDue,
    verdictDue,
    pledgeTokenAddress,
    {
      CID: '0x0000000000000000000000000000000000000000000000000000000000000123',
      contents: '',
    },
  ])
    .then((data) => {
      console.log('done', data);
    })
    .catch((error) => {
      console.log('____ERROR____', error);
    });
}

main();
