import {
  CommonGoodFactory__factory,
  CommonGood__factory,
} from '@commongood/shared/typechain';
import { Signer } from 'ethers';

/**
 *
 * @param signer
 * @param commonGoodFactoryAddress
 * @param data
 * @returns transaction receipt.
 */
export const deployCommonGoodFactoryContract = async (signer: Signer) => {
  const commonGoodDeployer = new CommonGood__factory(signer);
  const commonGoodMaster = await commonGoodDeployer.deploy(); // deploy common good master implementation

  const commonGoodFactoryDeployer = new CommonGoodFactory__factory(signer);
  return [
    await commonGoodFactoryDeployer.deploy(commonGoodMaster.address),
    commonGoodMaster,
  ];
};
