import { SignerWithAddress } from '@nomiclabs/hardhat-ethers/signers';
import { HardhatRuntimeEnvironment } from 'hardhat/types';

export interface THardhatAccounts {
  deployer: SignerWithAddress;
  user1: SignerWithAddress;
  user2: SignerWithAddress;
  user3: SignerWithAddress;
  user4: SignerWithAddress;
  user5: SignerWithAddress;
  judge: SignerWithAddress;
  operator: SignerWithAddress;
  governance: SignerWithAddress;
}

export const getHardhatSigners = async (
  hre: HardhatRuntimeEnvironment
): Promise<THardhatAccounts> => {
  const accounts = await hre.getNamedAccounts();
  return {
    deployer: await hre.ethers.getSigner(accounts.deployer),
    user1: await hre.ethers.getSigner(accounts.user1),
    user2: await hre.ethers.getSigner(accounts.user2),
    user3: await hre.ethers.getSigner(accounts.user3),
    user4: await hre.ethers.getSigner(accounts.user4),
    user5: await hre.ethers.getSigner(accounts.user5),
    judge: await hre.ethers.getSigner(accounts.judge),
    operator: await hre.ethers.getSigner(accounts.operator),
    governance: await hre.ethers.getSigner(accounts.governance),
  };
};
