/** Common Good Web3 Integration **/
import { Contract } from "web3-eth-contract";
import { CreateCommonGoodInput } from './types';
import * as w3	 from './web3';
import { formatCreateCommonGoodInput } from './formatters';


/** Deployes a new ERC20 contract **/
const createTokenForCommonGood = async (owner: string /*address*/, amount: number): Promise<string> => {
								const pledgeToken: Contract = await w3.deploy_pledge_token(owner, amount);
								const pledgeTokenAddress = pledgeToken?.options?.address;

								return pledgeTokenAddress;
}

//TODO
export const getUserCommonGood = () => {
								return "address";
}

/** 
* Create Common Good 
*	Creates Token for common good
*	Creates new common good by calling Factory Contract 
**/
export const createCommonGood = async (i: CreateCommonGoodInput): Promise<any> => {
								try {
																const formattedInput = formatCreateCommonGoodInput(i);
																const { conditionDataId, processDueTime, minPledgeDueTime, minPledge, judge, pledgeTokenAmount } = formattedInput;
																const owner = await w3.getContractOwnerAddres();
																const factoryContract: Contract =	w3.getFactoryCommonGoodContract();
																const pledgeTokenAddress = await createTokenForCommonGood(owner, pledgeTokenAmount);
																const gasLimit = await w3.getLatestBlockGasLimit();
																const response = await factoryContract.methods.createCommonGood(
																								judge, //address
																								conditionDataId, //bytes32
																								processDueTime, //uint256
																								minPledge,//uint256
																								minPledgeDueTime,//uint256
																								pledgeTokenAddress, //address
																).send({ from: owner, gas: gasLimit })

																return response;
								} catch (err) {
																console.log("Error in createCommonGood", err); // Better error handling
								}

}

export const pledge = async (amount: number): Promise<any> => { 
								try {
																const contract: Contract = w3.getCommonGoodContract();
																const response = await contract.methods.pledge(amount)

																return response;
								} catch (err) {
																console.log('Error in pledge', err)
								}

};


export const judgeSuccess = async (winnerAddress: string): Promise<void> => { 
								try {
																const contract: Contract = w3.getCommonGoodContract();
																const response = await contract.methods.judgeSuccess(winnerAddress);

																return response;
								} catch (err) {
																console.log('Error in pledge', err)
								}

};

export const withdrawPledge = async (): Promise<void> => { 
								try {
																const contract: Contract = w3.getCommonGoodContract();
																const response = await contract.methods.withrawPledge();

																return response;
								} catch (err) {
																console.log('Error in pledge', err)
								}

};

export const isProcessTimedOut = async (): Promise<void> => { 
								try {
																const contract: Contract = w3.getCommonGoodContract();
																const response = await contract.methods.timeOutProcess();

																return response;
								} catch (err) {
																console.log('Error in pledge', err)
								}

};


export const isMinPledgeTimedOut = async (): Promise<void> => { 
								try {
																const contract: Contract = w3.getCommonGoodContract();
																const response = await contract.methods.timeOutMinPledge();

																return response;
								} catch (err) {
																console.log('Error in pledge', err)
								}

};

