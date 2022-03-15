/* eslint-disable @typescript-eslint/no-explicit-any */
import { Web3Provider } from '@ethersproject/providers';
import { useWeb3React } from '@web3-react/core';
import { AbstractConnector } from '@web3-react/abstract-connector';
import { Web3ReactContextInterface } from '@web3-react/core/dist/types';
import { ethers } from 'ethers';
import React, { createContext, useCallback } from 'react';
import CommonGoodAbi from '../../artifacts/CommonGood.abi.json';
import PledgeTokenAbi from '../../artifacts/PledgeToken.abi.json';
import { MetaMask } from './connectors';
import { useEagerConnect, useInactiveListener } from './hooks';
import { z } from 'zod';
import { validateNetwork } from './validateNetwork';
interface IError {
  code?: number;
  message: string;
  data?: any;
}
interface Response {
  success: boolean;
  error?: IError;
  data?: any;
}

type PledgeFunction = (
  amount: string,
  comment: string,
  to: string,
  from?: string
) => Promise<Response>;

type JudgeFunction = (cg: string, executor: string) => Promise<Response>;

type WithdrawPledgeFunction = (cg: string) => Promise<Response>;

type SignMessageFunction = (message: string) => Promise<Response>;

interface Web3State {
  connectToMetaMask: () => void;
  getPledgeToken: (cg: string) => Promise<
    | {
        address: string;
        symbol: string;
        decimals: number;
      }
    | undefined
  >;
  pledge: PledgeFunction;
  withdrawPledge: WithdrawPledgeFunction;
  judgeSuccess: JudgeFunction;
  signMessage: SignMessageFunction;
  context: Web3ReactContextInterface<Web3Provider>;
}

const initialWeb3State: Web3State = {
  connectToMetaMask: () => {
    /* Do nothing */
  },
  getPledgeToken: async () => undefined,
  pledge: async () => ({ success: false } as Response),
  judgeSuccess: async () => ({ success: false } as Response),
  signMessage: async () => ({ success: false } as Response),
  withdrawPledge: async () => ({ success: false } as Response),
  context: {} as Web3ReactContextInterface<Web3Provider>,
};

const metamaskErrorSchema = z.object({
  code: z.number(),
  message: z.string(),
  stack: z.string().optional(),
});

export const Web3Context = createContext(initialWeb3State);

export const Web3ContextProvider = ({
  children,
}: {
  children: React.ReactElement;
}) => {
  const context = useWeb3React<Web3Provider>();
  const { library, account } = useWeb3React<Web3Provider>();
  const [activatingConnector, setActivatingConnector] = React.useState<
    AbstractConnector | undefined
  >();
  const { connector } = context;
  const provider = library?.provider;
  // handle logic to eagerly connect to the injected ethereum provider, if it exists and has granted access already
  const triedEager = useEagerConnect();

  // handle logic to connect in reaction to certain events on the injected ethereum provider, if it exists
  useInactiveListener(!triedEager || !!activatingConnector);

  // Pledge to a common good process
  // This is a 2 step operation (2 transactions):
  // 1. Approve withdrawl on the pledge token contract
  // 2. Call the common good contract pledge function (which transfers the token to the common good instance)
  const pledge = async (
    amount: string,
    comment: string,
    to: string,
    from = account
  ): Promise<Response> => {
    try {
      if (!provider || !from || !to || !amount)
        return { success: false, error: { message: 'Invalid input' } };
      await validateNetwork({ provider });
      const selectedCommonGood = to;
      const ethersProvider = new ethers.providers.Web3Provider(provider);
      const commonGood = new ethers.Contract(
        selectedCommonGood,
        CommonGoodAbi,
        ethersProvider
      );
      const pledgeToken = new ethers.Contract(
        await commonGood.pledgeToken(),
        PledgeTokenAbi,
        ethersProvider
      );
      const accountBalance = await pledgeToken.balanceOf(account);
      const decimals = await pledgeToken.decimals();
      const amountToTransfer = ethers.utils.parseUnits(amount, decimals);
      if (amountToTransfer.gt(accountBalance)) {
        const errorMessage = `User does not have enough balance. account balance: ${ethers.utils.formatUnits(
          accountBalance,
          decimals
        )}; amount entered: ${amount}`;
        console.log(errorMessage);
        return { success: false, error: { message: errorMessage } };
      }
      const signer = await ethersProvider.getSigner();
      const pledgeSigner = pledgeToken.connect(signer);
      const approvalTx = await pledgeSigner.approve(
        selectedCommonGood,
        amountToTransfer,
        { from: account }
      );
      // wait for the approval to be mined
      await approvalTx.wait();
      const signedCommonGood = commonGood.connect(signer);
      const pledgeResponse = await signedCommonGood.pledge(amountToTransfer, {
        from: account,
      });
      // wait for the pledge to be mined (TODO: check receipt)
      const receipt = await pledgeResponse.wait();
      console.log(receipt);
      return { success: true, data: pledgeResponse };
    } catch (err) {
      const metamaskError = metamaskErrorSchema.safeParse(err);
      if (metamaskError.success) {
        return {
          success: false,
          error: { message: metamaskError.data.message },
        };
      } else if (err instanceof Error) {
        return { success: false, error: { message: err.message } };
      }
      return { success: false, error: { message: `${err}` } };
    }
  };

  const signMessage = async (message: string) => {
    try {
      if (!provider) {
        return { success: false, error: { message: 'Invalid input' } };
      }
      await validateNetwork({ provider });
      const ethersProvider = new ethers.providers.Web3Provider(provider);
      const signer = ethersProvider.getSigner();
      const signature = await signer.signMessage(message);
      return { success: true, data: { message, signature } };
    } catch (err) {
      console.log('error', err);
      return { success: false, error: { message: `${err}` } };
    }
  };

  // Single judge success/abort judgment (for multiple judge flow, see VerdictModal component)
  const judgeSuccess = async (
    cg: string,
    executor: string
  ): Promise<Response> => {
    if (!provider || !executor || !cg)
      return { success: false, error: { message: 'Invalid input' } };
    await validateNetwork({ provider });
    const ethersProvider = new ethers.providers.Web3Provider(provider);
    try {
      const selectedCommonGood = cg;
      const commonGood = new ethers.Contract(
        selectedCommonGood,
        CommonGoodAbi,
        ethersProvider
      );
      const signer = ethersProvider.getSigner();
      const signedCommonGood = commonGood.connect(signer);
      const judgeResponse = await signedCommonGood.judgeSuccess(executor);
      // wait for the pledge to be mined (TODO: check receipt)
      const receipt = await judgeResponse.wait();
      console.log(receipt);
      return { success: true, data: judgeResponse };
    } catch (err) {
      console.log('error', err);
      const network = await ethersProvider.getNetwork();
      if (network.chainId === 1337) {
        const e = err as IError;
        return { success: false, error: e.data };
      }
      return { success: false, error: { message: `${err}` } };
    }
  };

  const withdrawPledge = async (cg: string): Promise<Response> => {
    if (!provider || !cg)
      return { success: false, error: { message: 'Invalid input' } };
    const ethersProvider = new ethers.providers.Web3Provider(provider);
    try {
      const selectedCommonGood = cg;
      const commonGood = new ethers.Contract(
        selectedCommonGood,
        CommonGoodAbi,
        ethersProvider
      );
      const signer = await ethersProvider.getSigner();
      const signedCommonGood = commonGood.connect(signer);
      const withdrawResponse = await signedCommonGood.withrawPledge();
      // wait for the pledge to be mined (TODO: check receipt)
      const receipt = await withdrawResponse.wait();
      console.log(receipt);
      return { success: true, data: withdrawResponse };
    } catch (err) {
      console.log('error', err);
      return { success: false, error: { message: `${err}` } };
    }
  };

  // handle logic to recognize the connector currently being activated
  React.useEffect(() => {
    if (activatingConnector && activatingConnector === connector) {
      setActivatingConnector(undefined);
    }
  }, [activatingConnector, connector]);

  const connectToMetaMask = (): void => {
    if (context.active) {
      context.deactivate();
    } else {
      context.activate(MetaMask);
    }
  };

  const getPledgeToken = useCallback(
    async (cg) => {
      if (!provider) {
        return undefined;
      }
      const ethersProvider = new ethers.providers.Web3Provider(provider);
      const commonGood = new ethers.Contract(cg, CommonGoodAbi, ethersProvider);
      const plegeTokenAddress = commonGood.pledgeToken();
      const pledgeToken = new ethers.Contract(
        plegeTokenAddress,
        PledgeTokenAbi,
        ethersProvider
      );
      return {
        address: plegeTokenAddress,
        symbol: await pledgeToken.symbol(),
        decimals: await pledgeToken.decimals(),
      };
    },
    [provider]
  );

  const web3: Web3State = {
    connectToMetaMask,
    pledge,
    judgeSuccess,
    signMessage,
    getPledgeToken,
    withdrawPledge,
    context,
  };

  return <Web3Context.Provider value={web3}>{children}</Web3Context.Provider>;
};

export const encodeJudgmentTransaction = (
  ethersProvider: Web3Provider,
  id: string,
  value: string
) => {
  const selectedCommonGood = id;
  const commonGood = new ethers.Contract(
    selectedCommonGood,
    CommonGoodAbi,
    ethersProvider
  );
  const signer = ethersProvider.getSigner();
  const signedCommonGood = commonGood.connect(signer);
  return signedCommonGood.interface.encodeFunctionData('judgeSuccess', [value]);
};

const errorMessages: Record<string, string> = {
  'Only judge': 'Only judges can pass verdict',
  'Minimal pledge timeout': 'Project inactive (minimal pledge timeout)',
  'Process timeout': 'Project inactive (execution timeout)',
  'Only after minimal pledge time': 'Only after minimal pledge time',
  'Process is not active anymore': 'Process is not active anymore',
};

export const resolveError = (error: unknown) => {
  const err = error as IError;
  if (!err) return 'Undefined error';

  const f = (s: string) =>
    Object.keys(errorMessages).find((x) => s.indexOf(x) >= 0);
  const errorMessage = f(err.message) || f(err.data.message);
  return errorMessage ? errorMessages[errorMessage] : 'Undefined error';
};
