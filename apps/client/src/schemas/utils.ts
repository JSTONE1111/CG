import { BigNumber } from 'ethers';
import { z } from 'zod';

export const bigNumberSchema = z.instanceof(BigNumber);

export const addressSchema = z
  .string()
  .refine((address: string): boolean => /^0x[a-fA-F0-9]{40}$/i.test(address));

export const contractDateSchemaTransformer = z
  .string()
  .length(10)
  .transform((s) => new Date(parseInt(s) * 1000));

export const bigNumberSchemaTransformer = z.preprocess(
  (a) => BigNumber.from(a),
  bigNumberSchema
);
