import { z } from 'zod';
import { addressSchema } from './utils';
import {
  commonGoodMetadataUserInfoSchema,
  CommonGoodSuggestedPledgeAmountSchema,
} from './CommonGoodMetadataSchema';
import {
  PledgeTokenAddressSchema,
  PledgeTokenSchema,
} from './CommonGoodPledgeTokenSchema';

export const CreateCommonGoodFormSchema = z.object({
  owner: addressSchema,
  processDueTime: z.date(), // Final time for the process
  minPledgeDueTime: z.date(), // Time to reach minimal pledge
  minPledge: z.preprocess(
    (a) => (typeof a === 'string' ? parseInt(a) : undefined),
    z.number()
  ), // Minimal pledge required for execution
  pledgeTokenAddress: PledgeTokenAddressSchema,
  title: z.string(),
  description: z.string(),
  objectives: z.string(),
  judgeInfo: commonGoodMetadataUserInfoSchema,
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
