import axios, { AxiosResponse } from "axios";
import { env } from "env";
import { CGGetResponse, CGJudgement } from "./types";

const CORE_API_URL = env.REACT_APP_API_URL;
console.log("🚀 ~ file: base.ts ~ line 4 ~ CORE_API_URL", CORE_API_URL);

const api = axios.create({
  baseURL: CORE_API_URL,
});

api.interceptors.response.use(undefined, (error) => {
  console.log("Errors In Http Request: ", error?.response?.data?.errors);
  const readableError = error?.toJSON().message;
  console.log(`Errors Message: ${readableError}`);
  throw error;
});

const _getData = <T>(response: AxiosResponse<T>) => response.data;

export const get = (address: string) =>
  api.get<CGGetResponse>(`/common-good/${address}`).then(_getData);

export const getJudgements = async (address: string) =>
  api.get<CGJudgement[]>(`/common-good/${address}/judgements`).then(_getData);

export const newJudgement = async (judgement: any): Promise<CGJudgement> =>
  api
    .post<CGJudgement>(
      `/common-good/${judgement.contractAddress}/judgements`,
      judgement
    )
    .then(_getData);

export const updateJudgement = async (
  judgement: CGJudgement
) => api.post<CGJudgement>(
    `/common-good/${judgement.contractAddress}/judgements/${judgement.id}`,
    judgement
  ).then(_getData)