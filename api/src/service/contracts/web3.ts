import HDWalletProvider from "@truffle/hdwallet-provider";
import CryptoJS from "crypto-js";
import Tx from "ethereumjs-tx";
import Web3 from 'web3';
import { Contract } from "web3-eth-contract";
import * as web3Utils from "web3-utils";
import CommonGoodAbi from "./artifacts/CommonGood.abi.json";
import CommonGoodFactoryAbi from "./artifacts/CommonGoodFactory.abi.json";
import PledgeTokenAbi from "./artifacts/PledgeToken.abi.json";

// const NODE_PROVIDER = process.env.PROVIDER || "https://ropsten.infura.io/v3/2b07ffe6591f40419b9f0dafc7ccddba";
const NODE_PROVIDER = process.env.PROVIDER || "http://127.0.0.1:8545";
const FACTORY_ADDRESS = process.env.FACTORY_COMMON_GOOD || "0x9546623FA03629dbe79A08C4A30341d3f2472FbF"; //INFURA
const PLEDGE_TOKEN_ADDRESS = process.env.PLEDGE_TOKEN || "0xccE758cFb44f9D540Aebe8934a1FE8CC76684929"; //INFURA
// const myPrivateKeyHex = '2fd839ba014dbddd078a78feb1902fa5a8460cadd2b02ca3b5d6f1c4580147c6';
const myPrivateKeyHex = '583af176efc5dd7c1061e33c07cd63c7d59381b905f5147ad9955d462e9dfac2';
const provider = new Web3.providers.HttpProvider(NODE_PROVIDER);
const localKeyProvider = new HDWalletProvider({
	privateKeys: [myPrivateKeyHex],
	providerOrUrl: provider,
});
export const web3 = new Web3(localKeyProvider);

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

/**not used */
// const args = [123, '0xdf3234', '03:00:21 12-12-12', true, '0xdf3234'];
// const types = ['uint', 'bytes32', 'string', 'bool', 'bytes'];
// const functionName = 'createCommonGood';
export const createInfuraTransaction = async ({ fromPrivateKey, types, args, toAddress, fromAddress, functionName }) => {
	const privateKey = Buffer.from(fromPrivateKey, 'hex')
	const fullName = functionName + '(' + types.join() + ')';
	const signature = CryptoJS.SHA3(fullName, { outputLength: 256 }).toString(CryptoJS.enc.Hex).slice(0, 8)
	const dataHex = signature + web3.eth.abi.encodeParameters(types, args)
	const data = '0x' + dataHex;
	const rawTx = {
		nonce: web3.utils.toHex(await web3.eth.getTransactionCount(fromAddress).then(data => data)),
		gasPrice: web3.utils.toHex(await web3.eth.getGasPrice().then(data => data)),
		gasLimit: web3.utils.toHex(300000), // Web3.toHex(300000)
		from: fromAddress,
		to: toAddress,
		value: web3.utils.toHex(10 ** 16),
		data
	}

	const tx = new Tx.Transaction(rawTx)
	tx.sign(privateKey)
	const serializedTx = '0x' + tx.serialize().toString('hex')

	const res = await web3.eth.sendSignedTransaction(serializedTx)
		.on('transactionHash', function (hash) {
			console.log(100, hash)
		})
		.on('receipt', function (receipt) {
			console.log(101, receipt)
			return receipt;
		})
		.on('confirmation', function (confirmationNumber, receipt) {
			// console.log(102, confirmationNumber, receipt)
		})
		.on('error', (e) => {
			console.log(103, e)
		})

	console.log("🚀 ~ file: web3.ts ~ line 103 ~ createInfuraTransaction ~ res", res)
}

/**not used */
export const deployContract = async (
	name: string,
	owner: string,
	args: any[] = [],
): Promise<Contract> => {
	try {
		// eslint-disable-next-line @typescript-eslint/no-var-requires
		const abi = require(`./artifacts/${name}.abi.json`);
		// eslint-disable-next-line @typescript-eslint/no-var-requires
		const bytecode = require(`./artifacts/${name}.bin.json`);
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