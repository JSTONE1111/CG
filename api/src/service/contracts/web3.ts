import Web3 from 'web3';
import { Contract } from "web3-eth-contract";
import * as web3Utils from "web3-utils";
import CGSingleExec from "./artifacts/CommonGood.abi.json";
import CGSingleExecFactory from "./artifacts/CommonGoodFactory.abi.json";

const node_provider_url = "http://127.0.0.1:8545";

export const web3 = new Web3(node_provider_url && node_provider_url?.startsWith("http")
	? new Web3.providers.HttpProvider(node_provider_url, {
		keepAlive: false,
	})
	: new Web3.providers.WebsocketProvider(node_provider_url));

export const getBlockCurrentTime = async (): Promise<string | number> => {
	const blockNum = await web3.eth.getBlockNumber();
	const block = await web3.eth.getBlock(blockNum);
	const currentTime: string | number = block.timestamp;

	return currentTime;
};

const deployContract = async (
	name: string,
	args: any[] = [],
): Promise<Contract> => {
	try {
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
		// console.log("Deployed " + name + " With Address", contractInstance?.options?.address)

		return contractInstance;
	} catch (err) {
		console.log('Error Deploy Contract', err)
	}
};

export const deploy_pledge_token = async (owner: string, amount: number) => {
	const pledgeToken: Contract = await deployContract('PledgeToken', [web3.utils.toBN(String(amount)) + "0".repeat(1), owner]);

	return pledgeToken;
};


export const getFactoryCommonGoodContract = (): Contract => {
	try {
		const factoryCommonGood: Contract = new web3.eth.Contract(
			CGSingleExecFactory as web3Utils.AbiItem[],
			"0x98545D94C1a72fAEbd263352787F8f7bB95eAe59" // CG Factory deployed contract
		);
		return factoryCommonGood;
	} catch (err) {
		console.log('err', err)
	}
};

export const getCommonGoodContract = (address: string): Contract => {
	try {
		const commonGood: Contract = new web3.eth.Contract(
			CGSingleExec as web3Utils.AbiItem[],
			address// single exec
		);
		return commonGood
	} catch (err) {
		console.log('err', err) // better error handling
	}
};

export const getCommonGoodContractData = async (address: string) => {
	try {
		const contract: Contract = getCommonGoodContract(address);
		
		const status = await contract.methods.status().call();
		const judge = await contract.methods.judge().call();
		const processDueTime = await contract.methods.processDueTime().call();
		const minPledge = await contract.methods.minPledge().call();
		const minPledgeDueTime = await contract.methods.minPledgeDueTime().call();
		const totalPledge = await contract.methods.totalPledge().call();
	
		return {
			status: String(status),
			judge: String(judge),
			processDueTime: Number(processDueTime),
			minPledge: Number(minPledge),
			minPledgeDueTime: Number(minPledgeDueTime),
			totalPledge: Number(totalPledge)
		}
	} catch (err) {
		console.error('err', err) // better error handling
		throw err;
	}
};

/*Temp*/
export const getContractOwnerAddres = async (): Promise<string> => {
	const [owner] = await web3.eth.getAccounts();

	return owner;
}

export const getLatestBlockGasLimit = async () => {
	const gasLimit = (await web3.eth.getBlock("latest")).gasLimit;

	return gasLimit;
}

// export const getFactoryContract = async (): Promise<any> => {
// 								try {
// 																const FactoryContractCG: Contract = new web3.eth.Contract(
// 																								CGSingleExecFactory as web3Utils.AbiItem[],
// 																								"0xBDB171155b6CD6b215A9553f61368895Bca9e94D" // CG Factory deployed contract
// 																);
// 																const currentTime = await getCurrentTimeInBlock
// 																const [owner, judge] = await web3.eth.getAccounts();
//
// 																const pledgeToken: Contract = await deploy_pledge_token(owner);
// 																const pledgeTokenAddress = pledgeToken?.options?.address
// 																const conditionDataId = "0x20160528";
// 																const processDueTime = Number(currentTime) + 1000
// 																const minPledgeDueTime = Number(currentTime) + 500
// 																const minPledge = 50000000
// 																const gasLimit = (await web3.eth.getBlock("latest")).gasLimit
//
// 																const factory_res = await FactoryContractCG.methods.createCommonGood(
// 																								judge, //address
// 																								web3.utils.asciiToHex(conditionDataId), //bytes32
// 																								web3.utils.toBN(processDueTime), //uint256
// 																								web3.utils.toBN(minPledge),//uint256
// 																								web3.utils.toBN(minPledgeDueTime),//uint256
// 																								pledgeTokenAddress, //address
// 																).send({ from: owner, gas: gasLimit })
//
// 																return factory_res;
// 																console.log('factory_res', factory_res.events.CommonGoodCreated);
// 								} catch (err) {
// 																console.log('err', err)
// 								}
//
// }
//
