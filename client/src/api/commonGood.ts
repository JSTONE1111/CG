import { getRequest, postRequest } from "./base";

export const get = async (address: string): Promise<any> => {
	try {
		const response = await getRequest(`/common-good/${address}`);

		return response;
	} catch (err) {
		console.log("Error in createCommonGood", err); // Better error handling
	}
}

export const pledge = async (pledger: string, amount: number, comment: string): Promise<any> => {
	try {
		// const address: string = "0x5cF99183a3B8407572Dc8c5C24b2FD14E2F301B2";
		const response = await postRequest(`/common-good/0x2DE52e9dF4205a6096E34c13675Ee4FB48FC6Ed2/pledge/deposit`,
		 { amount: amount, pledger: '0x2a5373590A021D39329F6b953ed1F9509eF3E766' });

		return response;
	} catch (err) {
		console.log("Error in createCommonGood", err); // Better error handling
		throw err;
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