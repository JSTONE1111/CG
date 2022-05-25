import { z } from 'zod';

export const addressSchema = z
  .string()
  .refine((address: string): boolean => /^0x[a-fA-F0-9]{40}$/i.test(address));
