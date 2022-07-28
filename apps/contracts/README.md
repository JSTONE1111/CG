# Contracts

We uses this [NX Hardhat Plugin](https://github.com/wighawag/hardhat-deploy) run all commands.

1. Create a `./privateKey.secret` file containing the private key of the wallet used to deploy.
2. Run the Nx command line*

```bash
yarn nx run contracts:deploy-{$network}
```

or

```bash
yarn build contracts
```

```bash
yarn build contracts
```

## Notes on command line execution

- Simple hardhat CLI execution such as `npx hardhat compile/test/compile` may fail. This is because with Nx `tsconfig` files will not be found.

- There may be a typechain bug in hardhat, thus double check that typechain is really generated. One way of forcing typechain to execute is by clearing the cache (in `hardhat.config.ts` look at the paths.cache)

## Verification

Contract artifacts will be outputted to `./deployments/$network/**` and should be checked in to the repo.

To verify the contracts on [Etherscan](https://etherscan.io), make sure you have an `ETHERSCAN_API_KEY` set in your `./.env` file. Then run the following:

```bash
npx hardhat --network $network etherscan-verify
```

This will verify all of the deployed contracts in `./deployments`.

## Environment

The repo comes with and example config in `.env.dist`. These represent the defaults; to modify them copy the file to `.env` and edit.

| Name              | Default | Description                                                             |
| ----------------- | ------- | ----------------------------------------------------------------------- |
| HARDHAT_LOGGING   | 1       | Logger switch                                                           |
| ETHERSCAN_API_KEY | -       | API key for etherscan. Used for deployed contract verification.         |
| ROPSTEN_RPC_URL   | -       | RPC URL for ropsten testnet deploy                                      |
| ROPSTEN_MNEMONIC  | -       | Wallet mnemonic for ropsten deploy                                      |
| TEST_REPORT_GAS   | 1       | Report gas usage after test                                             |
