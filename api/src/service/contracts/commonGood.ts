import { CGGetResponse } from "src/types";
import { Contract } from "web3-eth-contract";
import { formatCreateCommonGoodInput } from './formatters';
import { CreateCommonGoodInput } from './types';
import * as web3Service from './web3';

export const getCommonGood = async (address: string): Promise<CGGetResponse> => {
	const contract: Contract = await web3Service.getCommonGoodContract(address);
	const creationEvent = await getCommonGoodCreationLogs(address);
	if(!creationEvent) return
	const status = await contract.methods.status().call();
	const judge = await contract.methods.judge().call();
	const processDueTime = await contract.methods.processDueTime().call();
	const minPledge = await contract.methods.minPledge().call();
	const minPledgeDueTime = await contract.methods.minPledgeDueTime().call();
	const totalPledge = await contract.methods.totalPledge().call();
	const metadata = {
		title: "Develop a bridge between Etheruem and Near protocols",
	}

	return {
		status,
		judge,
		initialiser: creationEvent.initialiser,
		processDueTime: processDueTime,
		minPledge,
		minPledgeDueTime: minPledgeDueTime,
		totalPledge: totalPledge,
		metadata
	}
}

export const createCommonGood = async (i: CreateCommonGoodInput): Promise<any> => {
	try {
		const formattedInput = formatCreateCommonGoodInput(i);
		const { owner, conditionDataId, processDueTime, minPledgeDueTime, minPledge, judge } = formattedInput;
		const nonce = await web3Service.web3.eth.getTransactionCount(owner) ;
		const factoryContract: Contract = web3Service.getFactoryCommonGoodContract();
		const pledgeTokenAddress = getPledgeTokenAddress();
		const gasLimit = await web3Service.getLatestBlockGasLimit();
		const response = await factoryContract.methods.createCommonGood(
			judge, //address
			conditionDataId, //bytes32
			processDueTime, //uint256
			minPledge,//uint256
			minPledgeDueTime,//uint256
			pledgeTokenAddress, //address
		).send({ from: owner, nonce: nonce,  gasLimit, gasPrice: 10000000000 })

		return response;
	} catch (err) {
		console.error("Error in createCommonGood", err); 
	}
}

export const approve = async (cgAddress: string, pledger: string, amount: number): Promise<any> => {
	// TODO - Set allowance to 0 before approving new allowance
	// see: https://docs.openzeppelin.com/contracts/2.x/api/token/erc20#IERC20-approve-address-uint256-
	try {
		const pledgeTokenContract = web3Service.getPledgeToken();
		const response = await pledgeTokenContract.methods.approve(cgAddress, amount).send({ from: pledger });

		return response.status;
	} catch (err) {
		console.error('Error in approve', err);
		throw err;
	}

};

export const pledge = async (amount: number, contractAddress: string, pledger: string): Promise<any> => {
	try {
		const nonce = await web3Service.web3.eth.getTransactionCount(pledger);
		const gasLimit = await web3Service.getLatestBlockGasLimit();
		const contract: Contract = web3Service.getCommonGoodContract(contractAddress);
		const response = await contract.methods.pledge(amount).send({ from: pledger, gas: gasLimit, nonce  });

		return response;
	} catch (err) {
		console.error('Error in pledge', err);
	}
};


export const judgeSuccess = async (winnerAddress: string, contractAddress: string): Promise<void> => {
	try {
		const contract: Contract = web3Service.getCommonGoodContract(contractAddress);
		const response = await contract.methods.judgeSuccess(winnerAddress);

		return response;
	} catch (err) {
		console.error('Error in pledge', err);
	}
};

export const withdrawPledge = async (contractAddress: string): Promise<void> => {
	try {
		const contract: Contract = web3Service.getCommonGoodContract(contractAddress);
		const response = await contract.methods.withrawPledge().call();

		return response;
	} catch (err) {
		console.error('Error in pledge', err);
	}
};

export const amountPledged = async (contractAddress: string): Promise<void> => {
	try {
		const contract: Contract = web3Service.getCommonGoodContract(contractAddress);
		const response = await contract.methods.totalPledge().call();

		return response;
	} catch (err) {
		console.error('Error in pledge', err);
	}
};

export const isProcessTimedOut = async (contractAddress: string): Promise<void> => {
	try {
		const contract: Contract = web3Service.getCommonGoodContract(contractAddress);
		const response = await contract.methods.timeOutProcess().call();

		return response;
	} catch (err) {
		console.error('Error in pledge', err);
	}
};

export const isMinPledgeTimedOut = async (contractAddress: string): Promise<void> => {
	try {
		const contract: Contract = web3Service.getCommonGoodContract(contractAddress);
		const response = await contract.methods.timeOutMinPledge().call();

		return response;
	} catch (err) {
		console.error('Error in pledge', err);
	}
};

interface CommonGoodCreationEvent {
	initialiser: string,
	address: string
}

const getCommonGoodCreationLogs = async (address: string): Promise<CommonGoodCreationEvent> => {
	const factory = web3Service.getFactoryCommonGoodContract();
	const events = await factory.getPastEvents('CommonGoodCreated', { fromBlock: 0, toBlock: 500 });
	const data: CommonGoodCreationEvent = events.map((c: any) => ({
		initialiser: c?.returnValues?.initialiser,
		address: c?.returnValues?.newCommonGood,
	})).find(e => e?.address === address);

	return data;
}

const getPledgeTokenAddress =  (): string => {
	const pledgeToken: Contract = web3Service.getPledgeToken()
	const pledgeTokenAddress = pledgeToken?.options?.address;

	return pledgeTokenAddress;
}
