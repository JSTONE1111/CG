import { BigNumber } from 'ethers';
import { z } from 'zod';
import { getIpfsHashFromBytes32 } from '@commongood/shared/ipfs';

export const bigNumberSchema = z.instanceof(BigNumber);

export const subgraphCIDSchema = z
  .string()
  .length(64 + '0x'.length)
  .transform((s) =>
    getIpfsHashFromBytes32(
      // in previous implementation the CID was never used....
      // TODO: remove this after contract migration
      s === '0x0000000000000000000000000000000000000000000000000000000000000123'
        ? '0x27760977455fe32012071edd804c272e965bed4f2ba0ac98515bc45fc327886e'
        : s
    )
  );

export const subgraphDateSchemaTransformer = z
  .string()
  // TODO: add this back when contract migration.
  // .length(10)
  .transform((s) => new Date(parseInt(s) * 1000));

export const bigNumberSchemaTransformer = z.string().transform(BigNumber.from);
