const HDWalletProvider = require('@truffle/hdwallet-provider')

const PRIVATE_KEY = 'pk'
module.exports = {
  compilers: {
    solc: {
      version: '0.8.2',
    },
  },
  plugins: ['solidity-coverage'],
  networks: {
    development: {
      host: '127.0.0.1',
      port: 8545,
      network_id: '*',
    },
    test: {
      host: '127.0.0.1',
      port: 8545,
      network_id: '*',
    },
    ropsten: {
      // must be a thunk, otherwise truffle commands may hang in CI
      provider: () =>
        new HDWalletProvider([PRIVATE_KEY], 'https://ropsten.infura.io/v3/2b07ffe6591f40419b9f0dafc7ccddba'),
      network_id: '3',
    },
  },
}
