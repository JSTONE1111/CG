import { isAddress, getAddress } from '@ethersproject/address';
import { HardhatRuntimeEnvironment } from 'hardhat/types';

export const findFirstAddress = async (
  hre: HardhatRuntimeEnvironment,
  addr: string
): Promise<string> => {
  if (isAddress(addr)) {
    return getAddress(addr);
  }
  const accounts = await hre.ethers.provider.listAccounts();
  if (accounts !== undefined) {
    const temp: string | undefined = accounts.find((f: string) => f === addr);
    if (temp != null && hre.ethers.utils.isAddress(temp)) return temp[0];
  }
  throw new Error(`Could not normalize address: ${addr}`);
};
