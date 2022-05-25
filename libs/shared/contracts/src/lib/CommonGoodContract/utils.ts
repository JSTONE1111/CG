import { ethers } from 'ethers';
import { z } from 'zod';
import { AccountConnection } from '@commongood/shared/web3';

export enum ContractErrorType {
  insufficientFunds,
  mismatchedData,
}

export class ContractError extends Error {
  type: ContractErrorType;

  constructor(message: string, type: ContractErrorType) {
    super(message);
    this.type = type;
    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, ContractError);
    } else {
      this.stack = new Error(message).stack;
    }
  }
}

export type TransactionResponse<T = ethers.ContractReceipt> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      error:
        | {
            message: string;
            errorType: ContractErrorType;
          }
        | IError;
    };

interface IError {
  code?: number;
  message: string;
  data?: any;
}

export async function handlePossibleWrongNetworkError(
  error: unknown,
  accountConnection: AccountConnection
) {
  const network = await accountConnection.provider.getNetwork();
  if (network.chainId === 1337) {
    const e = error as IError;
    return { success: false, error: e.data || 'unknown' };
  }
  return;
}

export const ethereumRpcErrorSchema = z.object({
  code: z.number(),
  message: z.string(),
  data: z.any(),
  stack: z.string().optional(),
});
