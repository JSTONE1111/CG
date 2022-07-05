import { z } from 'zod';

export const pledgeTokensConfig = {
  rinkeby: {
    LINK: {
      address: '0x01BE23585060835E02B77ef475b0Cc51aA1e0709',
      symbol: 'LINK',
      decimals: 18,
    },
  },
};

export const pledgeTokens = [pledgeTokensConfig.rinkeby.LINK];

export const defaultPledgeToken = pledgeTokens[0];

// TODO: support multiple pledge tokens:
export const PledgeTokenSchema = z.object({
  address: z.literal(pledgeTokens[0].address),
  symbol: z.literal(pledgeTokens[0].symbol),
  decimals: z.literal(pledgeTokens[0].decimals),
});

export const PledgeTokenAddressSchema = z.literal(pledgeTokens[0].address);

export type PledgeToken = z.infer<typeof PledgeTokenSchema>;
