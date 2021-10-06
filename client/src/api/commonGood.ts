import { getRequest } from "./base";

export const get = async (address: string): Promise<any> => {
	try {
		const response = await getRequest(`/common-good/${address}`);
    console.log("🚀 ~ file: commonGood.ts ~ line 6 ~ get ~ response", response)
		// const response = {
		// 	title: "Developer a bridge between Etheruem and Near protocols",
		// 	raised: 100,
		// 	totalPledge: 10000,
		// 	initiator: '0x00000000000000',
		// 	minPledgeDueTime: 123123123, //unix
		// 	createdAt: '13/12/2020', // Date
		// 	processDueTime: 123123123, //unix
		// }
		return response;
	} catch (err) {
		console.log("Error in createCommonGood", err); // Better error handling
	}
}

// export const pledge = async (amount: number): Promise<any> => {
// 	try {
// 		const response = await API.pledge(amount);
// 		return response;
// 	} catch (err) {
// 		console.log("Error in createCommonGood", err); // Better error handling
// 	}
// }

// export const judgeSuccess = async (winnerAddress: string, contractAddress: string): Promise<void> => {
// 	try {
// 		const response = await API.judgeSuccess(winnerAddress);

// 		return response;
// 	} catch (err) {
// 		console.log('Error in pledge', err)
// 	}

// };

// export const withdrawPledge = async (contractAddress: string): Promise<void> => {
// 	try {
// 		const response = await API.withdrawPledge();

// 		return response;
// 	} catch (err) {
// 		console.log('Error in pledge', err)
// 	}

// };

// export const amountPledged = async (contractAddress: string): Promise<void> => {
// 	try {
// 		const response = await API.totalPledge();

// 		return response;
// 	} catch (err) {
// 		console.log('Error in pledge', err)
// 	}

// };

// export const isProcessTimedOut = async (contractAddress: string): Promise<void> => {
// 	try {
// 		const response = await API.timeOutProcess();

// 		return response;
// 	} catch (err) {
// 		console.log('Error in pledge', err)
// 	}

// };

// export const isMinPledgeTimedOut = async (contractAddress: string): Promise<void> => {
// 	try {
// 		const response = await API.timeOutMinPledge();

// 		return response;
// 	} catch (err) {
// 		console.log('Error in pledge', err)
// 	}

// };