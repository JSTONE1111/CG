/** Common Good Web3 Integration **/
import { CGGetResponse } from "src/types";
import { Contract } from "web3-eth-contract";
import { formatCreateCommonGoodInput } from './formatters';
import { CreateCommonGoodInput } from './types';
import * as web3Service from './web3';


/** Deployes a new ERC20 contract **/
const createTokenForCommonGood = async (owner: string /*address*/, amount: number): Promise<string> => {
	const pledgeToken: Contract = await web3Service.deploy_pledge_token(owner, amount);
	const pledgeTokenAddress = pledgeToken?.options?.address;

	return pledgeTokenAddress;
}


interface CommonGoodCreationEvent {
	initialiser: string,
	address: string
}

export const getCommonGoodLogs = async (address: string): Promise<CommonGoodCreationEvent[]> => {
	const factory = web3Service.getFactoryCommonGoodContract();
	const events = await factory.getPastEvents('CommonGoodCreated', { fromBlock: 0, toBlock: 500 });
	const data: CommonGoodCreationEvent[] = events.map((c: any) => ({
		initialiser: c.returnValues.initialiser,
		address: c.returnValues.newCommonGood,
	}));
	console.log("🚀 ~ file: commonGood.ts ~ line 21 ~ getCommonGoodLogs ~ data", data)
	return data;
}

export const getCommonGood = async (address: string): Promise<CGGetResponse> => {
	const contract: Contract = await web3Service.getCommonGoodContract(address);
	const creationEvent = await getCommonGoodLogs(address);
	const { initialiser } = creationEvent.find((e) => e.address === address)
	const status = await contract.methods.status().call();
	const judge = await contract.methods.judge().call();
	const processDueTime = await contract.methods.processDueTime().call();
	const minPledge = await contract.methods.minPledge().call();
	const minPledgeDueTime = await contract.methods.minPledgeDueTime().call();
	const totalPledge = await contract.methods.totalPledge().call();
	const metadata = {
		title: "Developer a bridge between Etheruem and Near protocols", //string
		createdAt: "TODO", // Date
	}
	const response: CGGetResponse = {
		status,
		judge,
		initialiser,
		processDueTime: processDueTime,
		minPledge,
		minPledgeDueTime: minPledgeDueTime,
		totalPledge: totalPledge,
		metadata
	}

	return response

}
/** 
*	Creates Token for CG
*	Creates new CG by calling Factory Contract 
**/
export const createCommonGood = async (i: CreateCommonGoodInput): Promise<any> => {
	try {
		const formattedInput = formatCreateCommonGoodInput(i);
		const { conditionDataId, processDueTime, minPledgeDueTime, minPledge, judge, pledgeTokenAmount } = formattedInput;
		const [owner] = await web3Service.web3.eth.getAccounts();
		const factoryContract: Contract = web3Service.getFactoryCommonGoodContract();
		const pledgeTokenAddress = await createTokenForCommonGood(owner, pledgeTokenAmount);
		const gasLimit = await web3Service.getLatestBlockGasLimit();
		const response = await factoryContract.methods.createCommonGood(
			judge, //address
			conditionDataId, //bytes32
			processDueTime, //uint256
			minPledge,//uint256
			minPledgeDueTime,//uint256
			pledgeTokenAddress, //address
		).send({ from: owner, gas: gasLimit })
		//response.events.CommonGoodCreated.returnValues["pledgeTokenAddress"] = pledgeTokenAddress;

		return response;
	} catch (err) {
		console.error("Error in createCommonGood", err); // Better error handling
	}
}

/** NOT WORKING (requires ERC token approval) **/
export const pledge = async (amount: number, contractAddress: string, pledger: string): Promise<any> => {
	try {
		const contract: Contract = await web3Service.getCommonGoodContract(contractAddress);
		const response = await contract.methods.pledge(web3Service.web3.utils.toWei(String(amount))).send({ from: pledger });

		return response;
	} catch (err) {
		console.error('Error in pledge', err);
	}
};


export const judgeSuccess = async (winnerAddress: string, contractAddress: string): Promise<void> => {
	try {
		const contract: Contract = await web3Service.getCommonGoodContract(contractAddress);
		const response = await contract.methods.judgeSuccess(winnerAddress);

		return response;
	} catch (err) {
		console.error('Error in pledge', err);
	}
};

export const withdrawPledge = async (contractAddress: string): Promise<void> => {
	try {
		const contract: Contract = await web3Service.getCommonGoodContract(contractAddress);
		const response = await contract.methods.withrawPledge().call();

		return response;
	} catch (err) {
		console.error('Error in pledge', err);
	}
};

export const amountPledged = async (contractAddress: string): Promise<void> => {
	try {
		const contract: Contract = await web3Service.getCommonGoodContract(contractAddress);
		const response = await contract.methods.totalPledge().call();

		return response;
	} catch (err) {
		console.error('Error in pledge', err);
	}
};

export const isProcessTimedOut = async (contractAddress: string): Promise<void> => {
	try {
		const contract: Contract = await web3Service.getCommonGoodContract(contractAddress);
		const response = await contract.methods.timeOutProcess().call();

		return response;
	} catch (err) {
		console.error('Error in pledge', err);
		throw err;
	}

};

export const isMinPledgeTimedOut = async (contractAddress: string): Promise<void> => {
	try {
		const contract: Contract = await web3Service.getCommonGoodContract(contractAddress);
		const response = await contract.methods.timeOutMinPledge().call();

		return response;
	} catch (err) {
		console.error('Error in pledge', err);
		throw err;
	}

};

