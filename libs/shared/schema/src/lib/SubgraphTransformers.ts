import { BigNumber } from 'ethers';
import { z } from 'zod';
import { getIpfsHashFromBytes32 } from '@commongood/shared/ipfs';

export const bigNumberSchema = z.instanceof(BigNumber);
export const subgraphCIDSchema = z
  .string()
  .length(64 + '0x'.length)
  .transform(getIpfsHashFromBytes32);

export const subgraphTimeIntervalSchemaTransformer = z
  .string()
  // TODO: add this back when contract migration.
  // .length(10)
  .transform((s) => new Date(parseInt(s) * 1000).getTime());

export const subgraphDateSchemaTransformer = z
  .string()
  // TODO: add this back when contract migration.
  // .length(10)
  .transform((s) => new Date(parseInt(s) * 1000));

export const bigNumberSchemaTransformer = z.string().transform(BigNumber.from);
