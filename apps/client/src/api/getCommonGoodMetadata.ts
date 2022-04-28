import { env } from '../env';
import { z } from 'zod';
import axios, { AxiosResponse } from 'axios';
import {
  CommonGoodMetadataSchema,
  PledgeTokenSchema,
} from '../schemas/CommonGoodSchemas';
import { addressSchema } from '../schemas/utils';

const CORE_API_URL = env.REACT_APP_API_URL;
console.log('🚀 CORE_API_URL', CORE_API_URL);

export const api = axios.create({
  baseURL: CORE_API_URL,
});

api.interceptors.response.use(undefined, (error) => {
  console.log('Errors In Http Request: ', error?.response?.data?.errors);
  const readableError = error?.toJSON().message;
  console.log(`Errors Message: ${readableError}`);
  throw error;
});

export const _getData = <T>(response: AxiosResponse<T>) => response.data;

const GetCommonGoodMetadataResponseDataSchema = z.object({
  pledgeToken: z.object({
    address: addressSchema,
    symbol: z.literal('USDC'),
    decimals: z.preprocess(
      (a) => (typeof a === 'string' ? parseInt(a) : undefined),
      z.number()
    ),
  }),
  metadata: z.object({
    createdAt: z.preprocess((a) => {
      if (typeof a === 'string') return new Date(a);
      return;
    }, z.date()),
    title: z.string(),
    description: z.string(),
    objectives: z.string(),
    projectChannel: z.string().optional(),
    suggestedPledgeAmounts: z
      .array(z.string())
      .min(6)
      .default([
        '5000000',
        '10000000',
        '11000000',
        '21000000',
        '25000000',
        '58000000',
      ]),
  }),
});

type GetCommonGoodMetadataResponseData = z.infer<
  typeof GetCommonGoodMetadataResponseDataSchema
>;

// This is glue for not having IPFS/CID working:
export const getCommonGoodMetadata = (address: string) =>
  api
    .get<GetCommonGoodMetadataResponseData>(`/common-good/${address}`)
    .then(({ data }) => GetCommonGoodMetadataResponseDataSchema.parse(data))
    .then(({ metadata, pledgeToken }) => {
      return CommonGoodMetadataSchema.parse({
        ...metadata,
        contractToken: PledgeTokenSchema.parse(pledgeToken),
      });
    });
