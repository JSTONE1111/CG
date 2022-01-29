import axios from "axios";
import { CGCreateData, CGMetadata, CGGetResponse } from "./types";
import { env } from "../env";

const CORE_API_URL = env.REACT_APP_API_URL;

const httpRequest = axios.create({
  baseURL: CORE_API_URL,
});

const getData = <T>({ data }: { data: T }) => data;

export const getCommonGood = (address: string) =>
  httpRequest
    .get<CGGetResponse>(`/common-good/${address}`, {
      validateStatus: (status) => status === 2000,
    })
    .then(getData);

export const newCommonGood = async (
  address: string,
  { metadata }: CGCreateData
) =>
  await httpRequest
    .post<CGMetadata>(
      `/common-good/create`,
      { address, metadata },
      {
        validateStatus: (status) => status === 200,
      }
    )
    .then(getData)
    .catch(() => null);
