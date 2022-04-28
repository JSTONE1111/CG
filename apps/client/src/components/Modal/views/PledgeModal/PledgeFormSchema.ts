import { ethers } from 'ethers';
import { z } from 'zod';

const amountOptionSchema = z
  .string({
    required_error: 'An option must be selected',
  })
  .regex(/(custom|suggested-\d+$)/m, 'An option must be selected');
const basePledgeFormSchema = z
  .object({
    amountOption: amountOptionSchema,
    amount: z.string().optional(),
    comment: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.amountOption === 'custom' && (data.amount || '').length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Amount is required',
        path: ['amount'], // path of error
      });
    }
  });

type CreatePledgeFormSchemaParams = {
  suggestedPledgeAmounts?: string[];
  contractToken?: {
    address: string;
    symbol: string;
    decimals: number;
  };
};

export function createPledgeFormSchema({
  suggestedPledgeAmounts,
  contractToken: pledgeToken,
}: CreatePledgeFormSchemaParams) {
  return basePledgeFormSchema.and(
    z.object({
      amountOption: amountOptionSchema.superRefine((value, ctx) => {
        const suggestedMatch = value.match(/^suggested-(\d+)$/);
        if (!suggestedMatch) {
          return;
        }
        if (!suggestedPledgeAmounts) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Invalid pledge amount',
          });
          return;
        }
        const suggestionIndex = parseInt(suggestedMatch[1], 10);
        let amountBn: ethers.BigNumber | undefined = undefined;
        try {
          amountBn = ethers.utils.parseUnits(
            suggestedPledgeAmounts[suggestionIndex],
            pledgeToken?.decimals
          );
        } catch {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Invalid pledge amount',
          });
          return;
        }
        if (amountBn.lte(0)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Invalid pledge amount',
          });
        }
      }),
      amount: z
        .string()
        .superRefine((value, ctx) => {
          let amountBn: ethers.BigNumber | undefined = undefined;
          try {
            amountBn = ethers.utils.parseUnits(value, pledgeToken?.decimals);
          } catch {
            ctx.addIssue({
              code: z.ZodIssueCode.invalid_string,
              message: 'Failed to parse input amount',
              validation: 'regex',
            });
            return;
          }
          if (amountBn.lte(0)) {
            ctx.addIssue({
              code: z.ZodIssueCode.invalid_string,
              message: 'Amount must be greater than 0',
              validation: 'regex',
            });
          }
        })
        .optional(),
    })
  );
}

export type PledgeFormValues = z.infer<typeof basePledgeFormSchema>;
