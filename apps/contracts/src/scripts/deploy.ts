import { ethers, run } from 'hardhat';
import { deployCommonGoodFactoryContract } from '@commongood/shared/hardhat';

async function main() {
  const [deployer] = await ethers.getSigners();
  const network = await ethers.provider.getNetwork();

  console.log('Compiling contracts');
  await run('compile');

  console.log(
    `Deploying contracts to ${network.name} (${network.chainId}) with account: ${deployer.address}`,
    deployer.address
  );

  console.log('Account balance:', (await deployer.getBalance()).toString());
  const [commonGoodFactoryContract,commonGoodMasterContract] = await deployCommonGoodFactoryContract();
  console.log(
    `Common good factory contract address: ${commonGoodFactoryContract.address}, master: ${commonGoodMasterContract.address}`,

  );
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
