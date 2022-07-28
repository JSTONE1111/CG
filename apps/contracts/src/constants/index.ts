import { ethers } from 'ethers';

export const MINUTE = 1000;
export const SECONDS_IN_DAY = 86400;
export const CID =
  '0x0000000000000000000000000000000000000000000000000000000000000123';
export const contents =
  'test 1234';
export const minPledge = 15000;
export const minPledgeTimeDuration = 10 * SECONDS_IN_DAY;
export const processTimeDuration = 100 * SECONDS_IN_DAY;

export const ONE_ETH = ethers.utils.parseEther('1');
