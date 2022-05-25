import * as dotenv from "dotenv";
import pkgDir from 'pkg-dir'

import '@typechain/hardhat';
import '@nomiclabs/hardhat-ethers';
import '@nomiclabs/hardhat-solhint';
import '@nomiclabs/hardhat-waffle';
import '@nomiclabs/hardhat-etherscan';
import 'hardhat-deploy';
import 'hardhat-gas-reporter';
import 'hardhat-contract-sizer';
import 'solidity-coverage';
import '@openzeppelin/hardhat-upgrades';
import 'tsconfig-paths/register';


import { HardhatUserConfig } from 'hardhat/types';

dotenv.config();

const rootPath = pkgDir.sync();

const config: HardhatUserConfig = {
  defaultNetwork: 'hardhat',
  networks: {
    // Hardhat dev Ethereum network node running on localhost
    // hardhat: {
    //   chainId: 1337,
    //   accounts: {
    //     count: 100,
    //     mnemonic: process.env.WALLET_MNEMONIC,
    //   },
    //   initialBaseFeePerGas: 0,
    // },
    ropsten: {
      url: process.env.ROPSTEN_URL || "",
      accounts:
        process.env.PRIVATE_KEY !== undefined ? [process.env.PRIVATE_KEY] : [],
    },
    rinkeby: {
      url: process.env.RINKEBY_URL || "",
      accounts:
        process.env.PRIVATE_KEY !== undefined ? [process.env.PRIVATE_KEY] : [],
    }
  },
  gasReporter: {
    enabled: process.env.REPORT_GAS !== undefined,
    currency: "USD",
  },
  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY,
  },
  solidity: {
    version: '0.8.4',
  },
  paths: {
    root: './',
    sources: './apps/contracts/src/contracts',
    tests: './apps/contracts/src/tests',
    cache: `${rootPath}/dist/apps/contracts/cache`,
    artifacts: `${rootPath}/dist/apps/contracts/artifacts`,
  },
  typechain: {
    outDir: `${rootPath}/libs/shared/contracts/src/generated`,
    target: 'ethers-v5',
  }
};

export default config;
