// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import { CommonGoodFactory__factory, CommonGoodFactory } from '../generated';
import { ethers } from 'ethers';

interface CommonGoodCreatedEvent {
  initialiser: string;
  newCommonGood: string;
  conditionDataId: string;
}

export type DeployCommonGoodContractData = Parameters<
  CommonGoodFactory['functions']['createCommonGood']
>;
/**
 *
 * @param signer
 * @param commonGoodFactoryAddress
 * @param data
 * @returns the address of the new common good.
 */
export const deployCommonGoodContract = async (
  signer: ethers.Signer,
  commonGoodFactoryAddress: string,
  data: DeployCommonGoodContractData
): Promise<{ contractAddress: string }> => {
  const commonGoodFactory = CommonGoodFactory__factory.connect(
    commonGoodFactoryAddress,
    // *must provider a signer not a provider*
    signer
  );
  console.log('Submitting transaction for a new common good');
  const tx = await commonGoodFactory.createCommonGood(...data);
  const receipt = await tx.wait();
  const event = receipt.events![0].args as unknown as CommonGoodCreatedEvent;
  return { contractAddress: event.newCommonGood };
};
