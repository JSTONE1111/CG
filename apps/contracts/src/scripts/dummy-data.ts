import hre, { ethers } from 'hardhat';
import { HardhatRuntimeEnvironment } from 'hardhat/types';
import { DeployFunction } from 'hardhat-deploy/types';
import fs from 'fs';
import { getHardhatSigners } from '@commongood/shared/hardhat';
import { pledgeTokensConfig } from '@commongood/shared/schema';
import pkgDir from 'pkg-dir';
const rootPath = pkgDir.sync();

console.log({ rootPath });

export const deployFn: DeployFunction = async (
  hre: HardhatRuntimeEnvironment
) => {
  const { deployments, getNamedAccounts } = hre;
  const { deploy } = deployments;

  const { deployer, tokenOwner } = await getNamedAccounts();
};

// import {
//   commonGoodMaster, factoryContract
// } from './contract.deploy.rinkeby.json';
const { commonGoodMaster, factoryContract } = JSON.parse(
  fs.readFileSync(
    `${rootPath}/apps/contracts/scripts/contract.deploy.rinkeby.json`,
    'utf-8'
  )
) as {
  commonGoodMaster: {
    address: string;
    block: number;
  };
  factoryContract: {
    address: string;
    block: number;
  };
};

const SECONDS_IN_DAY = 86400;
const MINUTE = 1000;

async function main(
  minPledgeTimeDuration = SECONDS_IN_DAY + 5 * MINUTE,
  processTimeDuration = SECONDS_IN_DAY + 5 * MINUTE
) {
  const signers = await getHardhatSigners(hre);
  console.log({ signers });

  const fundingDueAt = new Date(Date.now() + minPledgeTimeDuration);
  const verdictDueAt = new Date(fundingDueAt.getTime() + processTimeDuration);
  const minPledgeAmount = '1000000';
  const pledgeTokenAddress = pledgeTokensConfig.rinkeby.LINK.address;

  // signers.judge.address,
  // signers.operator.address,

  // const result = await submitCreateCommonGoodForm({
  //   signer: signers.deployer,
  //   verdictDueAt,
  //   fundingDueAt,
  //   clientParams: {
  //     pinataApiKey: process.env.NEXT_PUBLIC_PINATA_API_KEY,
  //     pinataSecretApiKey: process.env.NEXT_PUBLIC_PINATA_SECRET_API_KEY,
  //   }
  // });
  // )
}

main();
