// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import {
  CommonGoodFactory__factory,
  CommonGoodFactory,
} from '@commongood/shared/typechain';
import { ethers } from 'ethers';

export type DeployCommonGoodContractData = Parameters<
  CommonGoodFactory['functions']['createCommonGood']
>;
/**
 *
 * @param signer
 * @param commonGoodFactoryAddress
 * @param data
 * @returns transaction receipt
 */
export const deployCommonGoodContract = async (
  signer: ethers.Signer,
  commonGoodFactoryAddress: string,
  data: DeployCommonGoodContractData
) => {
  console.log('Submitting transaction for a new common good');
  const commonGoodFactory = CommonGoodFactory__factory.connect(
    commonGoodFactoryAddress,
    signer
  );
  const tx = await commonGoodFactory.createCommonGood(...data);
  console.log('transaction', { tx });
  const receipt = await tx.wait();
  console.log('transaction receipt', receipt);
  return receipt;
};

// interface CommonGoodCreatedEvent {
//   initializer: string;
//   newCommonGood: string;
//   CID: string;
// }
// const event = receipt.events![0].args as unknown as CommonGoodCreatedEvent;
// return { contractAddress: event.newCommonGood };
