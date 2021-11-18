import { Web3Provider } from "@ethersproject/providers";
import { useWeb3React } from "@web3-react/core";
import { Web3ReactContextInterface } from "@web3-react/core/dist/types";
import { ethers } from "ethers";
import React, { createContext } from "react";
import CommonGoodAbi from "../artifacts/CommonGood.abi.json";
import PledgeTokenAbi from "../artifacts/PledgeToken.abi.json";
import { MetaMask } from "./connectors";
import { useEagerConnect, useInactiveListener } from "./hooks";

const PLEDGE_TOKEN_ADDRESS = process.env.REACT_APP_COMMON_GOOD_PLEDGE_TOKEN_ADDRESS;

type PledgeResponse = { success: boolean, error?: { message?: string, code?: number }, data?: any };

type PledgeFunction = (amount: number, comment: string, to: string, from?: string) => Promise<PledgeResponse>;

interface Web3State {
	connectToMetaMask: () => void,
	pledge: PledgeFunction,
	context: Web3ReactContextInterface<Web3Provider>,
};

const initialWeb3State: Web3State = {
	connectToMetaMask: () => { },
	pledge: async (amount: number, comment: string, to: string, from?: string) => ({ success: false }) as PledgeResponse,
	context: {} as Web3ReactContextInterface<Web3Provider>,
};

export const Web3Context = createContext(initialWeb3State);

export const Web3ContextProvider = ({
	children,
}: {
	children: React.ReactElement;
}) => {
	const context = useWeb3React<Web3Provider>();
	const { library, account } = useWeb3React<Web3Provider>();
	const [activatingConnector, setActivatingConnector] = React.useState<any>();
	const { connector } = context;
	const provider = library?.provider;
	// handle logic to eagerly connect to the injected ethereum provider, if it exists and has granted access already
	const triedEager = useEagerConnect();

	// handle logic to connect in reaction to certain events on the injected ethereum provider, if it exists
	useInactiveListener(!triedEager || !!activatingConnector);

	const pledge = async (amount: number, comment: string, to: string, from = account): Promise<PledgeResponse> => {
		try {
			if (!provider || !from || !to || !amount || !PLEDGE_TOKEN_ADDRESS) return { success: false, error: { message: "Invalid input" } };
			const selectedCommonGood = to;
			const ethersProvider = new ethers.providers.Web3Provider(provider)
			const commonGood = new ethers.Contract(selectedCommonGood, CommonGoodAbi, ethersProvider)
			const pledgeToken = new ethers.Contract(PLEDGE_TOKEN_ADDRESS, PledgeTokenAbi, ethersProvider)
			const accountBalance = await pledgeToken.balanceOf(account)
			const decimals = await pledgeToken.decimals();
			const accountBalanceInHex = accountBalance._hex;
			const accountBalanceInInt = parseInt(accountBalanceInHex, 16);
			if (amount > accountBalanceInInt) {
				const errorMessage = `User does not have enough balance. account balance: ${accountBalanceInInt}; amount entered: ${amount}`;
				console.log(errorMessage)
				return { success: false, error: { message: errorMessage } };
			}
			const amountToTransfer = ethers.utils.parseUnits(String(amount), decimals);
			const signer = await ethersProvider.getSigner()
			const pledgeSigner = pledgeToken.connect(signer);
			const approvalTx = await pledgeSigner.approve(selectedCommonGood, amountToTransfer, { from: account });
			// wait for the approval to be mined
			await approvalTx.wait();
			const signedCommonGood = commonGood.connect(signer);
			const pledgeResponse = await signedCommonGood.pledge(amountToTransfer, { from: account });
			// wait for the pledge to be mined (TODO: check receipt)
			const receipt = await pledgeResponse.wait();
			console.log(receipt);
			return { success: true, data: pledgeResponse };
		} catch (err) {
			console.log("error", err);
			return { success: false, error: { message: `${err}` } };
		}
	}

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
	}

	const web3: Web3State = {
		connectToMetaMask,
		pledge,
		context
	};

	return <Web3Context.Provider value={web3}>{children}</Web3Context.Provider>;
};

// const params = [
// 	commonGoodFactoryAddress
// ];
// // const params = [ 
// // 	to: "0x8e30d731d827b41ffff6e55bc1624b96833d5c89", gasLimit: 8000000,
// // 	gasPrice: 9000000000,  ];
// // const gas = await library?.estimateGas(params);
// // console.log("🚀 ~ file: context.tsx ~ line 43 ~ getAccountBalance ~ gas", gas)
// // const so = await library?.getSigner()

// const nonce = await library?.getTransactionCount(account);
// const gasPrice =  await library?.getGasPrice();

// const prov = library?.provider;
// console.log("🚀 ~ file: context.tsx ~ line 49 ~ getAccountBalance ~ prov", prov)
// const accounts = await library?.listAccounts()
// console.log("🚀 ~ file: context.tsx ~ line 49 ~ getAccountBalance ~ accounts", accounts)
// // console.log("🚀 ~ file: context.tsx ~ line 47 ~ getAccountBalance ~ so", so)
// console.log("🚀 ~ file: context.tsx ~ line 48 ~ getAccountBalance ~ nonce", nonce)
// const accountBalance = await library?.getBalance(account);
// console.log("🚀 ~ file: context.tsx ~ line 48 ~ getAccountBalance ~ gasPrice", gasPrice?.toBigInt())
// // const contract = await library?.getCode("0x8e30d731D827b41FfFF6E55BC1624B96833D5C89")
// // console.log("🚀 ~ file: context.tsx ~ line 48 ~ getAccountBalance ~ contract", contract)
// console.log("🚀 ~ file: context.tsx ~ line 32 ~ account", account)
// console.log("🚀 ~ file: context.tsx ~ line 39 ~ accountBalance", accountBalance?.toBigInt().toString())