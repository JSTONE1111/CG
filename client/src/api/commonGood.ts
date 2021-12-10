import { getRequest, postRequest } from "./base";
import { CGJudgement } from "./types";

export const get = async (address: string): Promise<any> => {
	try {
		const response = await getRequest(`/common-good/${address}`);

		return response;
	} catch (err) {
		console.log("Error in createCommonGood", err);
	}
}

export const getJudgements = async (address: string): Promise<CGJudgement[]> => {
		const response = await getRequest(`/common-good/${address}/judgements`);
		if (response.data)
			return response.data as CGJudgement[];
		
		throw new Error(response);
}

export const newJudgement = async (judgement: any): Promise<CGJudgement> => {
	const address = judgement.contractAddress;
	const response = await postRequest(`/common-good/${address}/judgements`, judgement);
	if (response.data)
		return response.data as CGJudgement;

	// Error in post request
	throw new Error(response);
}

export const updateJudgement = async (judgement: CGJudgement): Promise<CGJudgement> => {
	const address = judgement.contractAddress;
	const id = judgement.id;
	const response = await postRequest(`/common-good/${address}/judgements/${id}`, judgement);
	if (response.data)
		return response.data as CGJudgement;

	// Error in post request
	throw new Error(response);
}
