import { z } from 'zod';
import {
  bigNumberSchema,
  bigNumberSchemaTransformer,
} from './SubgraphTransformers';
import { addressSchema, fileSchema } from './utils';

export const EoaRecordSchema = z.object({
  id: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),

  pledgeCount: z.number().optional(),
  withdrawCount: z.number().optional(),
  pledgeTotal: bigNumberSchemaTransformer.optional(),
});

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

export const commonGoodMetadataLinksSchema = z.map(
  z.union([
    z.literal('webpage'),
    z.literal('notion'),
    z.literal('discord'),
    z.literal('twitter'),
    z.literal('telegram'),
  ]),
  z.object({
    url: z.string().url(),
  })
);

const photoKeysSchema = z.union([
  z.literal('main'),
  z.literal('cover'),
  z.literal('catalog'),
]);

const photosSchema = z.map(
  photoKeysSchema,
  z.object({
    index: z.number().int().max(10),
    ipfsHash: z.string(),
  })
);

export const commonGoodMetadataSchema = z.object({
  title: z.string(),
  tagline: z.string(),
  photos: photosSchema,
  initiator: commonGoodMetadataUserInfoSchema,
  team: commonGoodMetadataUserInfoSchema,
  admins: z.array(commonGoodMetadataUserInfoSchema).optional(),
  links: commonGoodMetadataLinksSchema,
  milestones: z.array(
    z.object({
      title: z.string(),
    })
  ),
});

export type CommonGoodMetadata = z.infer<typeof commonGoodMetadataSchema>;

export const commonGoodCreatePayloadSchema = commonGoodMetadataSchema.merge(
  z.object({
    startDate: z.date(),
    milestones: z.array(
      z.object({
        dueDate: z.date(),
        title: z.string(),
        minRaisedAmount: bigNumberSchema,
        fundReleaseAmount: bigNumberSchema,
      })
    ),
    photos: z.map(
      photoKeysSchema,
      z.object({
        file: fileSchema,
      })
    ),
  })
);

export type CommonGoodCreatePayload = z.infer<
  typeof commonGoodCreatePayloadSchema
>;
