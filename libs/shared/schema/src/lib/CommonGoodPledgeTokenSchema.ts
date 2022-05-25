import { z } from 'zod';

export const pledgeTokens = [
  {
    address: '0x4DBCdF9B62e891a7cec5A2568C3F4FAF9E8Abe2b',
    symbol: 'USDC',
    decimals: 6,
  },
];

export const defaultPledgeToken = pledgeTokens[0];

// TODO: support multiple pledge tokens:
export const PledgeTokenSchema =
  pledgeTokens.length === 1
    ? z.object({
        address: z.literal(pledgeTokens[0].address),
        symbol: z.literal(pledgeTokens[0].symbol),
        decimals: z.literal(pledgeTokens[0].decimals),
      })
    : z.union([
        z.object({
          address: z.literal(pledgeTokens[0].address),
          symbol: z.literal(pledgeTokens[0].symbol),
          decimals: z.literal(pledgeTokens[0].decimals),
        }),
        z.object({
          address: z.literal(pledgeTokens[1].address),
          symbol: z.literal(pledgeTokens[1].symbol),
          decimals: z.literal(pledgeTokens[1].decimals),
        }),
      ]);

export const PledgeTokenAddressSchema =
  pledgeTokens.length === 1
    ? z.literal(pledgeTokens[0].address)
    : z.union([
        z.literal(pledgeTokens[0].address),
        z.literal(pledgeTokens[1].address),
      ]);

export type PledgeToken = z.infer<typeof PledgeTokenSchema>;
