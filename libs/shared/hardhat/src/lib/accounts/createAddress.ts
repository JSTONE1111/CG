import { ethers } from 'ethers';
import { keccak256, randomBytes } from 'ethers/lib/utils';

export const createAddress = (
  from: string,
  initCode: string
): {
  address: string;
  from: string;
  salt: Uint8Array;
  initCodeHash: string;
  initCode: string;
} => {
  const salt = randomBytes(32);
  const initCodeHash = keccak256(initCode);

  const address = ethers.utils.getCreate2Address(from, salt, initCodeHash);
  return { address, from, salt, initCodeHash, initCode };
};
