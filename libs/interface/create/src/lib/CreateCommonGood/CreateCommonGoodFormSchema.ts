import {
  commonGoodMetadataUserInfoSchema,
  fileSchema,
} from '@commongood/shared/schema';
import { ethers } from 'ethers';
import { z } from 'zod';
import moment from 'moment';
import { formatEth } from '@commongood/shared/utils';

export const CreateCommonGoodFormSchema = z.object({
  title: z.string().max(15),
  tagline: z.string().max(60),
  team: commonGoodMetadataUserInfoSchema,
  notionUrl: z.string().url().optional(),
  discordUrl: z.string().url().optional(),
  websiteUrl: z.string().url().optional(),
  twitterUrl: z.string().url().optional(),
  telegramUrl: z.string().url().optional(),
  mainPhoto: z
    .object({
      file: fileSchema,
      previewUrl: z.string(),
    })
    .optional(),
  milestones: z
    .array(
      z.object({
        dueDate: z
          .custom<moment.Moment>((value) => moment.isMoment(value))
          .refine((dueDate) => moment().add(1, 'hour').isBefore(dueDate), {
            message: 'Due date must be at least 1 hour from now',
          }),
        minRaisedAmount: z.string(),
        fundReleaseAmount: z.string(),
      })
    )
    .nonempty()
    .superRefine((milestones, context) => {
      let claimableAmount = ethers.BigNumber.from(0);
      milestones.forEach((milestone, index) => {
        const prevMilestone = index > 0 ? milestones[index - 1] : null;
        if (prevMilestone?.dueDate?.isAfter?.(milestone.dueDate)) {
          context.addIssue({
            path: [index, 'dueDate'],
            message: 'Due date must be after previous milestone',
            code: z.ZodIssueCode.custom,
          });
        }
        try {
          const minRaisedAmount = ethers.utils.parseEther(
            milestone.minRaisedAmount
          );
          const prevMinRaisedAmount = prevMilestone
            ? ethers.utils.parseEther(prevMilestone.minRaisedAmount)
            : null;
          if (
            prevMinRaisedAmount != null &&
            minRaisedAmount.lte(prevMinRaisedAmount)
          ) {
            context.addIssue({
              path: [index, 'minRaisedAmount'],
              message: `Must be greater than ${
                formatEth(prevMinRaisedAmount, { precision: 4, suffix: 'Ξ ' })
                  .formattedETHAmount
              }`,
              code: z.ZodIssueCode.custom,
            });
          }
          claimableAmount = claimableAmount.add(minRaisedAmount);
          try {
            const fundReleaseAmount = ethers.utils.parseEther(
              milestone.fundReleaseAmount
            );
            if (fundReleaseAmount.gt(claimableAmount)) {
              context.addIssue({
                path: [index, 'fundReleaseAmount'],
                message: `Must be less than or equal to ${
                  formatEth(claimableAmount.abs(), {
                    precision: 4,
                    suffix: 'Ξ ',
                  }).formattedETHAmount
                }`,
                code: z.ZodIssueCode.custom,
              });
            }
            claimableAmount = claimableAmount.sub(fundReleaseAmount);
          } catch (err) {
            context.addIssue({
              path: [index, 'fundReleaseAmount'],
              message: 'Invalid amount',
              code: z.ZodIssueCode.custom,
            });
          }
        } catch (err) {
          context.addIssue({
            path: [index, 'minRaisedAmount'],
            message: 'Invalid amount',
            code: z.ZodIssueCode.custom,
          });
        }
      });
    }),
});

export type CreateCgFormValues = z.infer<typeof CreateCommonGoodFormSchema>;
