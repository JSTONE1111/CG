import { getRequest } from "./base";

export const get = async (address: string): Promise<any> => {
	try {
		const response = await getRequest(`/common-good/${address}`);

		return response;
	} catch (err) {
		console.log("Error in createCommonGood", err);
	}
}
