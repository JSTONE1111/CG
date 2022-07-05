// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import {
  CommonGoodFactory,
  CommonGood,
  CommonGoodFactory__factory,
  CommonGood__factory,
} from '@commongood/shared/typechain';
import { ethers } from 'hardhat';

export const deployCommonGoodFactoryContract = async (): Promise<
  [CommonGoodFactory, CommonGood]
> => {
  const commonGoodFactoryDeployer =
    await ethers.getContractFactory<CommonGoodFactory__factory>(
      'CommonGoodFactory'
    );
  const commonGoodDeployer =
    await ethers.getContractFactory<CommonGood__factory>('CommonGood');

  const commonGoodMaster = await commonGoodDeployer.deploy(); // deploy common good master implementation

  return [
    await commonGoodFactoryDeployer.deploy(commonGoodMaster.address),
    commonGoodMaster,
  ];
};
