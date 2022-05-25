import { z } from 'zod';
import { addressSchema } from './utils';
import { CommonGoodSuggestedPledgeAmountSchema } from './CommonGoodMetadataSchema';
import { PledgeTokenSchema } from './CommonGoodPledgeTokenSchema';
import {
  MetamaskChainSchema,
  SupportedChainIdSchema,
  ChainNetworkSchema,
  getChainIdFromMetamask,
} from './MetamaskSchema';

export const ChainInstanceSchema = z.object({
  chainId: SupportedChainIdSchema,
  network: ChainNetworkSchema,
});
export type ChainInstance = z.infer<typeof ChainInstanceSchema>;

export const CommonGoodAppEnvSchema = z.object({
  REACT_APP_API_URL: z.string().url(),
  REACT_APP_CLIENT_URL: z.string().url().optional(),
  REACT_APP_API_URL_CHAIN_ID: z.preprocess(
    getChainIdFromMetamask,
    MetamaskChainSchema
  ),
  REACT_APP_COMMON_GOOD_FACTORY_ADDRESS: addressSchema,
  REACT_APP_COMMON_GOOD_PLEDGE_TOKEN_ADDRESS: addressSchema,
  REACT_APP_SUBGRAPH_URL: z.string().url(),
  REACT_APP_INFURA_IPFS_PROJECT_ID: z.string(),
  REACT_APP_INFURA_IPFS_PROJECT_SECRET: z.string(),
  REACT_APP_PINATA_API_KEY: z.string(),
  REACT_APP_PINATA_SECRET_API_KEY: z.string(),
  REACT_APP_IPFS_GATEWAY_HOST: z.string(),
  chain: ChainInstanceSchema,
  pledgeTokens: z.array(PledgeTokenSchema),
  defaultPledgeToken: PledgeTokenSchema,
  defaultSuggestedAmount: CommonGoodSuggestedPledgeAmountSchema,
});

export type CommonGoodAppEnv = z.infer<typeof CommonGoodAppEnvSchema>;
