import { JsonRpcSigner } from '@ethersproject/providers';
import { ethers, BigNumber } from 'ethers';
import { TransactionResponse, ethereumRpcErrorSchema } from './utils';
import { EthereumRpcError } from 'eth-rpc-errors';
import { CommonGood__factory, CommonGood } from '@commongood/shared/typechain';
import { AccountConnection } from '@commongood/shared/web3';
import { extractPledgeEvent } from './CommonGoodContractCallsHelper';
import { waitForBlock } from '@commongood/shared/subgraph-client';

// 2. Call the common good contract pledge function (which transfers the token to the common good instance)
export class CommonGoodContractCalls {
  // Used with Gnosis
  static getInterface(address: string, signer: JsonRpcSigner) {
    return CommonGood__factory.connect(address, signer).interface;
  }

  static async pledge({
    amount,
    comment,
    accountConnection,
    contractAddress,
  }: {
    accountConnection: AccountConnection;
    contractAddress: string;
    amount: BigNumber;
    comment: string;
  }) {
    if (!accountConnection || !amount) throw new Error('Invalid input');
    try {
      const { signer, account: from } = accountConnection;
      const commonGoodContract = await CommonGood__factory.connect(
        contractAddress,
        signer
      );
      console.log('running pledge', {
        comment,
        from,
        value: amount,
      });

      const tx = await commonGoodContract.pledge(comment, {
        from,
        value: amount,
      });
      // wait for the pledge to be mined (TODO: check receipt)
      const event = await extractPledgeEvent(tx);

      console.log('Pledge Transactions receipt Created', {
        event,
      });

      if (event?.blockNumber) {
        await waitForBlock(event.blockNumber);
      }

      return event;
    } catch (err) {
      const metamaskError = ethereumRpcErrorSchema.safeParse(err);
      if (metamaskError.success) {
        throw new EthereumRpcError(
          metamaskError.data.code,
          metamaskError.data.message,
          metamaskError.data.data
        );
      }
      throw err;
    }
  }

  static async withdrawPledge({
    accountConnection,
    contractAddress,
  }: {
    accountConnection: AccountConnection;
    contractAddress: string;
  }): Promise<TransactionResponse<ethers.ContractTransaction>> {
    if (!accountConnection)
      return { success: false, error: { message: 'Invalid input' } };

    const { signer } = accountConnection;
    try {
      const commonGoodContract = await CommonGood__factory.connect(
        contractAddress,
        signer
      );
      const withdrawResponse = await commonGoodContract.withdrawPledge();
      // wait for the pledge to be mined (TODO: check receipt)
      const receipt = await withdrawResponse.wait();
      console.log(receipt);
      return { success: true, data: withdrawResponse };
    } catch (err) {
      console.log('error', err);
      return { success: false, error: { message: `${err}` } };
    }
  }

  static async announce({
    accountConnection,
    contractAddress,
    args,
  }: {
    args: Parameters<CommonGood['functions']['announce']>;
    accountConnection: AccountConnection;
    contractAddress: string;
  }) {
    if (!accountConnection)
      return { success: false, error: { message: 'Invalid input' } };

    const { signer } = accountConnection;
    try {
      const commonGoodContract = await CommonGood__factory.connect(
        contractAddress,
        signer
      );
      const response = await commonGoodContract.announce(...args);
      // wait for the pledge to be mined (TODO: check receipt)
      const receipt = await response.wait();
      console.log(receipt);
      return { success: true, data: response };
    } catch (err) {
      console.log('error', err);
      return { success: false, error: { message: `${err}` } };
    }
  }

  static async setMetadata({
    accountConnection,
    contractAddress,
    args,
  }: {
    args: Parameters<CommonGood['functions']['setMetadata']>;
    accountConnection: AccountConnection;
    contractAddress: string;
  }) {
    if (!accountConnection)
      return { success: false, error: { message: 'Invalid input' } };

    const { signer } = accountConnection;
    try {
      const commonGoodContract = await CommonGood__factory.connect(
        contractAddress,
        signer
      );
      const response = await commonGoodContract.setMetadata(...args);
      // wait for the pledge to be mined (TODO: check receipt)
      const receipt = await response.wait();
      console.log(receipt);
      return { success: true, data: response };
    } catch (err) {
      console.log('error', err);
      return { success: false, error: { message: `${err}` } };
    }
  }

  static async claim({
    accountConnection,
    contractAddress,
    args,
  }: {
    args: Parameters<CommonGood['functions']['claim']>;
    accountConnection: AccountConnection;
    contractAddress: string;
  }) {
    if (!accountConnection)
      return { success: false, error: { message: 'Invalid input' } };

    const { signer } = accountConnection;
    try {
      const commonGoodContract = await CommonGood__factory.connect(
        contractAddress,
        signer
      );
      const response = await commonGoodContract.claim(...args);
      // wait for the pledge to be mined (TODO: check receipt)
      const receipt = await response.wait();
      console.log(receipt);
      return { success: true, data: response };
    } catch (err) {
      console.log('error', err);
      return { success: false, error: { message: `${err}` } };
    }
  }
}
