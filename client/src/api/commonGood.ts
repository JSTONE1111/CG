import { getRequest, postRequest } from "./base";

export const get = async (address: string): Promise<any> => {
	try {
		const response = await getRequest(`/common-good/${address}`);

		return response;
	} catch (err) {
		console.log("Error in createCommonGood", err);
	}
}

export const getJudgements = async (address: string): Promise<any> => {
	try {
		const response = await getRequest(`/common-good/${address}/judgements`);

		return response;
	} catch (err) {
		console.log("Error in getJudgements", err);
	}
}

export const newJudgement = async (judgement: any): Promise<any> => {
	try {
		const address = judgement.contractAddress;
		const response = await postRequest(`/common-good/${address}/judgements`, judgement);

		return response;
	} catch (err) {
		console.log("Error in newJudgement", err);
	}
}
