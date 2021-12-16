import axios, { AxiosResponse } from "axios";
import { CGCreateData, CGCreateRequest, CGMetadata } from "./types";
import { env } from 'env';

const CORE_API_URL = env.REACT_APP_API_URL;

const httpRequest = axios.create({
	baseURL: CORE_API_URL,
});



export const newCommonGood = async (address: string, cgData: CGCreateData): Promise<CGMetadata | null> => {
    // Update database
    const body: CGCreateRequest = { address: address, metadata: cgData.metadata };
    const response =  await httpRequest.post(`/common-good/create`, body);
    if (response.status === 200)
        return response.data as CGMetadata;

    return null;
}
