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
																const [ owner ] = await w3.web3.eth.getAccounts();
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
//

																return response;
								} catch (err) {
																console.log("Error in createCommonGood", err); // Better error handling
								}

}

export const pledge = async (amount: number, contractAddress: string): Promise<any> => { 
								try {
																const [owner, pledger] = await w3.web3.eth.getAccounts();
																const contract: Contract = await w3.getCommonGoodContract(contractAddress);
																const ownerBalance = await w3.web3.eth.getBalance(owner);
																console.log('owner balance', ownerBalance)
																const balance = await w3.web3.eth.getBalance(pledger);
																console.log('balance', balance);
																const response = await contract.methods.pledge(w3.web3.utils.toBN("1")).send({from: owner});

																return response;
								} catch (err) {
																console.log('Error in pledge', err)
								}

};


export const judgeSuccess = async (winnerAddress: string, contractAddress: string): Promise<void> => { 
								try {
																const contract: Contract = await w3.getCommonGoodContract(contractAddress);
																const response = await contract.methods.judgeSuccess(winnerAddress);

																return response;
								} catch (err) {
																console.log('Error in pledge', err)
								}

};

export const withdrawPledge = async (contractAddress: string): Promise<void> => { 
								try {
																const contract: Contract = await w3.getCommonGoodContract(contractAddress);
																const response = await contract.methods.withrawPledge();

																return response;
								} catch (err) {
																console.log('Error in pledge', err)
								}

};

export const isProcessTimedOut = async (contractAddress: string): Promise<void> => { 
								try {
																const contract: Contract = await w3.getCommonGoodContract(contractAddress);
																const response = await contract.methods.timeOutProcess().call();

																return response;
								} catch (err) {
																console.log('Error in pledge', err)
								}

};


export const isMinPledgeTimedOut = async (contractAddress: string): Promise<void> => { 
								try {
																const contract: Contract = await w3.getCommonGoodContract(contractAddress);
																const response = await contract.methods.timeOutMinPledge().call();

																return response;
								} catch (err) {
																console.log('Error in pledge', err)
								}

};

