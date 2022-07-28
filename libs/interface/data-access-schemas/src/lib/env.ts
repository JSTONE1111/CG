import { z } from 'zod';
import { ethereumAddressSchema } from '@commongood/shared/schemas';

export const InterfaceEnvSchema = z.object({
  API_URL: z.string().url(),
  CLIENT_URL: z.string().url().optional(),
  CHAIN_ID: z.string(),
  COMMON_GOOD_FACTORY_ADDRESS: ethereumAddressSchema,
  SUBGRAPH_URL: z.string().url(),
  INFURA_ID: z.string(),
  FORTMATIC_API_KEY: z.string().optional(),
  INFURA_IPFS_PROJECT_ID: z.string(),
  INFURA_IPFS_PROJECT_SECRET: z.string(),
  IPFS_GATEWAY_HOST: z.string(),
  PINATA_API_KEY: z.string(),
  PINATA_SECRET_API_KEY: z.string(),
  ENVIRONMENT: z.union([z.literal('production'), z.literal('dev')]),
});

export type InterfaceEnv = z.infer<typeof InterfaceEnvSchema>;
