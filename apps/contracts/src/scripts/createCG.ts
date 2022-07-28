import { SECONDS_IN_DAY } from './../constants';
import { deployCommonGoodContract } from '@commongood/contracts';
import { BigNumber } from 'ethers';
import { ethers } from 'hardhat';
// import { getBytes32FromIpfsHash } from '@commongood/shared/ipfs';

const commonGoodFactoryAddress = '0x2ceAcF0Bd911DfAB49d58d54162119dbB0D97935';

async function main() {
  const [deployer] = await ethers.getSigners();
  // const network = await ethers.provider.getNetwork();

  const timestamp = BigNumber.from(
    (await ethers.provider.getBlock('latest')).timestamp
  );

  const fundraisingTimeDuration = 10 * SECONDS_IN_DAY;

  const dueDate = timestamp.add(fundraisingTimeDuration);
  const totalRaisedAmount = ethers.utils.parseEther('1');
  const fundReleaseAmount = totalRaisedAmount.mul(0.01);

  console.log({ deployer });


  return await deployCommonGoodContract(deployer, commonGoodFactoryAddress, [
    {
      adminAddresses: [deployer.address],
      judgeAddress: deployer.address,
      milestones: [
        {
          CID: '',
          dueDate,
          fundReleaseAmount,
          totalRaisedAmount,
        },
      ],
      teamAddress: deployer.address,
    },
    {
      CID: '',
      contents: '',
    }
  ])
    .then((data) => {
      console.log('done', data);
    })
    .catch((error) => {
      console.log('____ERROR____', error);
    });
}

main();
