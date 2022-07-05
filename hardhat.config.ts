import * as dotenv from 'dotenv';
import pkgDir from 'pkg-dir';
import fs from 'fs';

import '@typechain/hardhat';
import '@nomiclabs/hardhat-ethers';
import '@nomiclabs/hardhat-solhint';
import '@nomiclabs/hardhat-waffle';
import '@nomiclabs/hardhat-etherscan';
import 'hardhat-deploy';
// import 'hardhat-gas-reporter';
import 'hardhat-contract-sizer';
import 'solidity-coverage';
import '@openzeppelin/hardhat-upgrades';
import 'tsconfig-paths/register';

import { HardhatUserConfig } from 'hardhat/types';
import { hardhatNamedAccounts } from './libs/shared/hardhat/src/lib/setup';

const rootPath = pkgDir.sync();
const envPath = `${rootPath}/.env`;
dotenv.config({
  path: envPath,
});
const infuraId = process.env.INFURA_ID;

console.log('hardhat config', {
  infura:
    typeof infuraId === 'undefined'
      ? 'no infura id provided'
      : `infuraId: ${infuraId}`,
  rootPath,
  envPath,
});

const defaultNetwork = 'localhost';

function privateKey() {
  try {
    console.log('Read public key', mnemonic);
    const privateKey = fs
      .readFileSync(`${rootPath}/privateKey.secret`)
      .toString()
      .trim();
    console.log('Read private key successfully', privateKey);
    return privateKey;
  } catch (e) {
    if (defaultNetwork !== 'localhost') {
      console.log('☢️ WARNING: No privateKey file created for a deploy account.');
    }
  }
  return '';
}

function mnemonic() {
  try {
    console.log('Read mnemonic successfully', mnemonic);
    const mnemonics = fs
      .readFileSync(`${rootPath}/mnemonic.txt`)
      .toString()
      .trim();
    console.log('Read mnemonic successfully', mnemonic);
    return mnemonic;
  } catch (e) {
    if (defaultNetwork !== 'localhost') {
      console.log('☢️ WARNING: No mnemonic file created for a deploy account.');
    }
  }
  return '';
}

/**
 * See {@link hardhatNamedAccounts} to define named accounts
 */
const namedAccounts = hardhatNamedAccounts as {
  [name: string]:
    | string
    | number
    | { [network: string]: null | number | string };
};

const config: HardhatUserConfig = {
  defaultNetwork: 'hardhat',
  namedAccounts,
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
    // ropsten: {
    //   url: 'https://ropsten.infura.io/v3/' + infuraId,
    //   accounts: {
    //     mnemonic: mnemonic(),
    //   },
    // },
    goerli: {
      url: 'https://goerli.infura.io/v3/' + infuraId,
      gasPrice: 50000000000,
      accounts: [privateKey()]
    },
    rinkeby: {
      url: 'https://rinkeby.infura.io/v3/' + infuraId,
      gasPrice: 50000000000,
      accounts: [privateKey()],
        // {
        //   privateKey:
        //     ,
        //   balance: '1677500000000000000',
        // },
      // ],
    },
    // mainnet: {
    //   url: 'https://mainnet.infura.io/v3/' + infuraId,
    //   gasPrice: 50000000000,
    //   accounts: {
    //     mnemonic: mnemonic(),
    //   },
    // },
  },
  // gasReporter: {
  //   enabled: process.env.REPORT_GAS !== undefined,
  //   currency: "USD",
  // },
  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY,
  },
  solidity: {
    version: '0.8.15',
  },
  paths: {
    root: `${rootPath}/apps/contracts`,
    sources: `${rootPath}/apps/contracts/src/contracts`,
    tests: `${rootPath}/apps/contracts/src/test`,
    cache: `${rootPath}/dist/apps/contracts/cache`,
    artifacts: `${rootPath}/dist/apps/contracts/artifacts`,
    deploy: `${rootPath}/apps/contracts/scripts/deploy.ts`,
  },
  typechain: {
    outDir: `${rootPath}/libs/shared/typechain/src/generated`,
    target: 'ethers-v5',
  },
};

export default config;
