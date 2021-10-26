import Web3 from 'web3';
import { Contract } from "web3-eth-contract";
import * as web3Utils from "web3-utils";
import CommonGoodAbi from "./artifacts/CommonGood.abi.json";
import CommonGoodFactoryAbi from "./artifacts/CommonGoodFactory.abi.json";
import PledgeTokenAbi from "./artifacts/PledgeToken.abi.json";

// const NODE_PROVIDER = process.env.PROVIDER || "https://ropsten.infura.io/v3/2b07ffe6591f40419b9f0dafc7ccddba";
const NODE_PROVIDER = process.env.PROVIDER;
const FACTORY_ADDRESS = process.env.FACTORY_COMMON_GOOD
const PLEDGE_TOKEN_ADDRESS = process.env.PLEDGE_TOKEN;

export let web3;
export const startWeb3Service = () => {
	const provider = new Web3.providers.HttpProvider(NODE_PROVIDER);
	const localKeyProvider = new HDWalletProvider({
		mnemonic: process.env.GANACHE_MNEMONIC,
		providerOrUrl: provider,
	});

	web3 = new Web3(localKeyProvider);
	return web3;
}
/**old implementation */
// export const web3 = new Web3(NODE_PROVIDER && NODE_PROVIDER?.startsWith("https")
// 	? new Web3.providers.HttpProvider(NODE_PROVIDER, {
// 		keepAlive: false,
// 	})
// 	: new Web3.providers.WebsocketProvider(NODE_PROVIDER));

export const getBlockCurrentTime = async (): Promise<string | number> => {
	const blockNum = await web3.eth.getBlockNumber();
	const block = await web3.eth.getBlock(blockNum);
	const currentTime: string | number = block.timestamp;

	return currentTime;
};

export const getPledgeTokenAddress = (): string => PLEDGE_TOKEN_ADDRESS

export const getPledgeToken = (): Contract => {
	try {
		const abi = PledgeTokenAbi as web3Utils.AbiItem[];
		const pledgeTokenContract: Contract = new web3.eth.Contract(abi, PLEDGE_TOKEN_ADDRESS);

		return pledgeTokenContract;
	} catch (err) {
		console.log('errrr', err)
	}
};


export const getFactoryCommonGoodContract = (): Contract => {
	try {
		const abi = CommonGoodFactoryAbi as web3Utils.AbiItem[];
		const factoryContract: Contract = new web3.eth.Contract(abi, FACTORY_ADDRESS);

		return factoryContract;
	} catch (err) {
		console.log('err', err)
	}
};

export const getCommonGoodContract = (address: string): Contract => {
	try {
		const abi = CommonGoodAbi as web3Utils.AbiItem[];
		const commonGood: Contract = new web3.eth.Contract(abi, address);

		return commonGood
	} catch (err) {
		console.log('err', err)
	}
};

export const getLatestBlockGasLimit = async (): Promise<number> => {
	const gasLimit = (await web3.eth.getBlock("latest")).gasLimit;

	return gasLimit;
}
