const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const _ = require('lodash');
const tempy = require('tempy');

const defaultAppEnv = dotenv.parse(
  fs.readFileSync(path.join(__dirname, '.env'))
);
const defaultRootEnv = dotenv.parse(
  fs.readFileSync(path.join(__dirname, '../../.env'))
);

const env = {
  ...defaultRootEnv,
  ...defaultAppEnv,
};

const blacklist = [
  'NODE_ENV',
  'NEXT_PUBLIC_ENVIRONMENT',
  'SKIP_PREFLIGHT_CHECK',
  'NX_SUBGRAPH_URL',
  'INFURA_ID',
  'HARDHAT_TARGET_NETWORK',
  'ETHERSCAN_API_KEY',
  'TEST_REPORT_GAS',
  'REPORT_GAS',
];

const finalEnv = _.omit(env, blacklist);

const serializedEnv = [];
for (const [key, value] of Object.entries(finalEnv)) {
  serializedEnv.push(`${key}=${JSON.stringify(value)}`);
}

const tempFilePath = tempy.file();
fs.writeFileSync(tempFilePath, serializedEnv.join('\n'));
console.log(tempFilePath);
