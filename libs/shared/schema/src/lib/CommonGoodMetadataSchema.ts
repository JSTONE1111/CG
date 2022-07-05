import { z } from 'zod';
import { PledgeTokenSchema } from './CommonGoodPledgeTokenSchema';
import { addressSchema } from './utils';

export const commonGoodMetadataUserInfoSchema = z.object({
  address: addressSchema,
  info: z.string().optional(),
});

export const CommonGoodSuggestedPledgeAmountSchema = z
  .array(z.string())
  .length(6);
export type CommonGoodSuggestedPledgeAmount = z.infer<
  typeof CommonGoodSuggestedPledgeAmountSchema
>;

export const CommonGoodMetadataSchema = z.object({
  pledgeToken: PledgeTokenSchema,
  title: z.string(),
  description: z.string(),
  objectives: z.string(),
  judge: commonGoodMetadataUserInfoSchema,
  initiator: commonGoodMetadataUserInfoSchema,
  operator: commonGoodMetadataUserInfoSchema,
  projectChannel: z.string().url().optional(),
  suggestedPledgeAmounts: CommonGoodSuggestedPledgeAmountSchema,
});

export type CommonGoodMetadata = z.infer<typeof CommonGoodMetadataSchema>;
