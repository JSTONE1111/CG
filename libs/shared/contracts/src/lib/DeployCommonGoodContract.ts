import { extractCreationEvent } from './CommonGoodContractCalls/CommonGoodContractCallsHelper';
import {
  CommonGoodFactory__factory,
  CommonGoodFactory,
} from '@commongood/shared/typechain';
import { ethers } from 'ethers';
import { ethereumRpcErrorSchema } from './CommonGoodContractCalls';
import { EthereumRpcError } from 'eth-rpc-errors';
import { waitForBlock } from '@commongood/shared/subgraph-client';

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
  try {
    console.log('Submitting transaction for a new common good');
    const commonGoodFactory = CommonGoodFactory__factory.connect(
      commonGoodFactoryAddress,
      signer
    );
    const tx = await commonGoodFactory.createCommonGood(...data);
    console.log('transaction', { tx });
    // wait for the pledge to be mined (TODO: check receipt)
    const event = await extractCreationEvent(tx);
    if (!event) {
      throw new Error('failed extracting common good creation event');
    }
    if (event?.blockNumber) {
      await waitForBlock(event.blockNumber);
    }
    return event;
  } catch (error) {
    const metamaskError = ethereumRpcErrorSchema.safeParse(error);
    if (metamaskError.success) {
      throw new EthereumRpcError(
        metamaskError.data.code,
        metamaskError.data.message,
        metamaskError.data.data
      );
    }
    throw error;
  }
};
