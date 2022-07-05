export interface PledgeToken {
  address: string,
  decimals: number,
  symbol: string
}

export const pledgeTokens = {
  rinkeby: {
    'LINK': {
      address: '0x01BE23585060835E02B77ef475b0Cc51aA1e0709',
      symbol: 'LINK',
      decimals: 18,
    },
  }
}
