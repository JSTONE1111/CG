import { z } from 'zod';
import {
  commonGoodMetadataUserInfoSchema,
  CommonGoodSuggestedPledgeAmountSchema,
} from './CommonGoodMetadataSchema';
import {
  PledgeTokenAddressSchema,
  PledgeTokenSchema,
} from './CommonGoodPledgeTokenSchema';

export const CreateCommonGoodFormSchema = z.object({
  verdictDueAt: z.date(), // Final time for the process
  fundingDueAt: z.date(), // Time to reach minimal pledge
  minPledgeAmount: z.preprocess(
    (a) =>
      typeof a === 'string'
        ? parseInt(a)
        : typeof a === 'number'
        ? a
        : undefined,
    z.number()
  ), // Minimal pledge required for execution
  pledgeTokenAddress: PledgeTokenAddressSchema,
  title: z.string(),
  description: z.string(),
  objectives: z.string(),
  judge: commonGoodMetadataUserInfoSchema,
  operator: commonGoodMetadataUserInfoSchema,
  initiator: commonGoodMetadataUserInfoSchema,
  projectChannel: z.string().url().optional(),
  suggestedPledgeAmounts: CommonGoodSuggestedPledgeAmountSchema,
});

export type CreateCommonGoodForm = z.infer<typeof CreateCommonGoodFormSchema>;

export const CreateCommonGoodFormSubmitSchema =
  CreateCommonGoodFormSchema.extend({
    pledgeToken: PledgeTokenSchema,
  });

export type CreateCommonGoodFormSubmit = z.infer<
  typeof CreateCommonGoodFormSubmitSchema
>;
