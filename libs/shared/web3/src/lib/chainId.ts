export function parseChainIdInt(chainId: string) {
  if (chainId.substring(0, 2) === '0x') {
    return parseInt(chainId, 16);
  }
  return parseInt(chainId, 10);
}
