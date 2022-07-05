# Deploy

We uses this [NX Hardhat Plugin](https://github.com/wighawag/hardhat-deploy) run all commands.

1. Create a `./privateKey.secret` file containing the private key of the wallet used to deploy.
2. Run

```bash
`yarn nx run contracts:deploy-{network}`
```

## Verification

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
