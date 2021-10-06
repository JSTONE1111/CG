import Web3 from 'web3';
import { Contract } from "web3-eth-contract";
import * as web3Utils from "web3-utils";
import CommonGoodAbi from "./artifacts/CommonGood.abi.json";
import CommonGoodFactoryAbi from "./artifacts/CommonGoodFactory.abi.json";

const nodeProvider = process.env.PROVIDER;
const FACTORY_ADDRESS = process.env.FACTORY_COMMON_GOOD;

export const web3 = new Web3(nodeProvider && nodeProvider?.startsWith("http")
	? new Web3.providers.HttpProvider(nodeProvider, {
		keepAlive: false,
	})
	: new Web3.providers.WebsocketProvider(nodeProvider));

export const getBlockCurrentTime = async (): Promise<string | number> => {
	const blockNum = await web3.eth.getBlockNumber();
	const block = await web3.eth.getBlock(blockNum);
	const currentTime: string | number = block.timestamp;

	return currentTime;
};

export const deployPledgeToken =
	async (owner: string, amount: number): Promise<Contract> => {
		const pledgeToken: Contract = await deployContract('PledgeToken', [web3.utils.toBN(String(amount)) + "0".repeat(1), owner]);

		return pledgeToken;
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

/*Temp*/
export const getContractOwnerAddres = async (): Promise<string> => {
	const [owner] = await web3.eth.getAccounts();

	return owner;
}

export const getLatestBlockGasLimit = async (): Promise<number> => {
	const gasLimit = (await web3.eth.getBlock("latest")).gasLimit;

	return gasLimit;
}

const deployContract = async (
	name: string,
	args: any[] = [],
): Promise<Contract> => {
	try {
		// eslint-disable-next-line @typescript-eslint/no-var-requires
		const abi = require(`./artifacts/${name}.abi.json`);
		// eslint-disable-next-line @typescript-eslint/no-var-requires
		const bytecode = require(`./artifacts/${name}.bin.json`);
		const [owner] = await web3.eth.getAccounts();
		const sendOptions = {
			from: owner,
			gas: (await web3.eth.getBlock("latest")).gasLimit,
			gasPrice: "25000000000",
		};

		const tempContract = new web3.eth.Contract(abi as web3Utils.AbiItem[]);
		const tx = tempContract.deploy({
			data: bytecode,
			arguments: args,
		});

		const contractInstance = await tx.send(sendOptions);
		console.log("Deployed " + name + " With Address", contractInstance?.options?.address)

		return contractInstance;
	} catch (err) {
		console.log('Error Deploy Contract', err)
	}
};
