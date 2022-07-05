import { JsonRpcSigner } from '@ethersproject/providers';
import { ethers, BigNumber } from 'ethers';
import {
  handlePossibleWrongNetworkError,
  TransactionResponse,
  ContractErrorType,
  ethereumRpcErrorSchema,
  ContractError,
} from './utils';
import { EthereumRpcError } from 'eth-rpc-errors';
import {
  CommonGood__factory,
  PledgeToken__factory,
  CommonGood,
} from '@commongood/shared/typechain';
import { PledgeToken } from '@commongood/shared/schema';
import { AccountConnection } from '@commongood/shared/web3';

// 2. Call the common good contract pledge function (which transfers the token to the common good instance)
export class CommonGoodContractCalls {
  // Used with Gnosis
  static getInterface(address: string, signer: JsonRpcSigner) {
    return CommonGood__factory.connect(address, signer).interface;
  }

  static async judgeVerdict({
    accountConnection,
    contractAddress,
    args,
  }: {
    accountConnection: AccountConnection;
    contractAddress: string;
    args: Parameters<CommonGood['functions']['judgeVerdict']>;
  }): Promise<TransactionResponse<ethers.ContractReceipt>> {
    if (!accountConnection || !args[0])
      return { success: false, error: { message: 'Invalid input' } };

    const { signer } = accountConnection;
    try {
      const commonGoodContract = await CommonGood__factory.connect(
        contractAddress,
        signer
      );
      const judgeResponse = await commonGoodContract.judgeVerdict(...args);
      // wait for the pledge to be mined (TODO: check receipt)
      const receipt = await judgeResponse.wait();
      console.log(receipt);
      return { success: true, data: receipt };
    } catch (err) {
      console.log('error', err);
      await handlePossibleWrongNetworkError(err, accountConnection);
      return { success: false, error: { message: `${err}` } };
    }
  }

  static async pledge({
    amount,
    accountConnection,
    contractAddress,
    token,
    comment,
  }: {
    accountConnection: AccountConnection;
    contractAddress: string;
    amount: string;
    token: PledgeToken;
    comment: string;
  }): Promise<TransactionResponse<ethers.ContractTransaction>> {
    try {
      if (!accountConnection || !amount || !token.address)
        throw new Error('Invalid input');

      // APPROVE TX:
      const { signer, account } = accountConnection;
      const pledgeTokenContract = PledgeToken__factory.connect(
        token.address,
        signer
      );
      const [accountBalance, decimals] = await Promise.all([
        pledgeTokenContract.balanceOf(account),
        pledgeTokenContract.decimals(),
      ]);
      // TODO: is it necessary to fail if decimal number mismatch?
      if (decimals !== token.decimals) {
        throw new ContractError(
          `Decimal provided (${token.decimals}) did not match ERC20 decimals ${decimals}`,
          ContractErrorType.mismatchedData
        );
      }
      const amountToTransfer = ethers.utils.parseUnits(amount, decimals);
      if (amountToTransfer.gt(accountBalance)) {
        const errorMessage = `User does not have enough balance. account balance: ${ethers.utils.formatUnits(
          accountBalance,
          decimals
        )}; amount entered: ${amount}`;
        console.log(errorMessage);
        throw new ContractError(
          errorMessage,
          ContractErrorType.insufficientFunds
        );
      }
      const pledgeSigner = pledgeTokenContract.connect(signer);
      const increaseAllowanceTx = await pledgeSigner.approve(
        contractAddress,
        amountToTransfer,
        {
          from: accountConnection.account,
        }
      );
      // wait for the approval to be mined
      await increaseAllowanceTx.wait();

      // APPROVE TX DONE
      const commonGoodContract = await CommonGood__factory.connect(
        contractAddress,
        signer
      );
      const pledgeResponse = await commonGoodContract.pledge(
        amountToTransfer,
        comment,
        {
          from: accountConnection.account,
        }
      );
      // wait for the pledge to be mined (TODO: check receipt)
      const receipt = await pledgeResponse.wait();
      const event =
        (receipt.events &&
          receipt.events.length &&
          (
            receipt.events[receipt.events.length - 1] as unknown as {
              args: {
                amount: BigNumber;
                from: string;
              };
            }
          ).args) ||
        null;

      console.log('Pledge Transactions receipt Created', {
        receipt,
        event: {
          amount: event?.amount.toString(),
          from: event?.from,
        },
      });
      return { success: true, data: pledgeResponse };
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
      /* cSpell:disable */
      const withdrawResponse = await commonGoodContract.withdrawPledge();
      /* cSpell:enable */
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
      /* cSpell:disable */
      const response = await commonGoodContract.announce(...args);
      /* cSpell:enable */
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
      /* cSpell:disable */
      const response = await commonGoodContract.setMetadata(...args);
      /* cSpell:enable */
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
      /* cSpell:disable */
      const response = await commonGoodContract.claim(...args);
      /* cSpell:enable */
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
