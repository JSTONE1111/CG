import { JsonRpcSigner } from '@ethersproject/providers';
import { ethers } from 'ethers';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import {
  CommonGood__factory,
  PledgeToken__factory,
} from '@commongood/contracts/types';
import { PledgeToken, AccountConnection } from '../../../types';
import {
  handlePossibleWrongNetworkError,
  TransactionResponse,
  ContractErrorType,
  ethereumRpcErrorSchema,
  ContractError,
} from './utils';
import { EthereumRpcError } from 'eth-rpc-errors';

// 2. Call the common good contract pledge function (which transfers the token to the common good instance)

export interface ContractTransactionBaseVariables {
  accountConnection: AccountConnection;
  contractAddress: string;
}

export type PledgeVariables = ContractTransactionBaseVariables & {
  amount: string;
  token: PledgeToken;
};

export type JudgeSuccessVariables = ContractTransactionBaseVariables & {
  winner: string;
};

export class CommonGoodContract {
  // Used with Gnosis
  static getInterface(address: string, signer: JsonRpcSigner) {
    return CommonGood__factory.connect(address, signer).interface;
  }

  static async judgeSuccess({
    winner,
    accountConnection,
    contractAddress,
  }: JudgeSuccessVariables): Promise<
    TransactionResponse<ethers.ContractReceipt>
  > {
    if (!accountConnection || !winner)
      return { success: false, error: { message: 'Invalid input' } };

    const { signer } = accountConnection;
    try {
      const commonGoodContract = await CommonGood__factory.connect(
        contractAddress,
        signer
      );
      const judgeResponse = await commonGoodContract.judgeSuccess(winner);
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
  }: PledgeVariables): Promise<
    TransactionResponse<ethers.ContractTransaction>
  > {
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
          'Decimal provided did not match ERC20 decimals',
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
      const approvalTx = await pledgeSigner.approve(
        contractAddress,
        amountToTransfer,
        {
          from: accountConnection.account,
        }
      );
      // wait for the approval to be mined
      await approvalTx.wait();

      // APPROVE TX DONE
      const commonGoodContract = await CommonGood__factory.connect(
        contractAddress,
        signer
      );
      const pledgeResponse = await commonGoodContract.pledge(amountToTransfer, {
        from: accountConnection.account,
      });
      // wait for the pledge to be mined (TODO: check receipt)
      const receipt = await pledgeResponse.wait();
      console.log('Pledge Transactions Receipt', receipt);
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
  }: ContractTransactionBaseVariables): Promise<
    TransactionResponse<ethers.ContractTransaction>
  > {
    if (!accountConnection)
      return { success: false, error: { message: 'Invalid input' } };

    const { signer } = accountConnection;
    try {
      const commonGoodContract = await CommonGood__factory.connect(
        contractAddress,
        signer
      );
      /* cSpell:disable */
      const withdrawResponse = await commonGoodContract.withrawPledge();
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
}
