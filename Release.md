# Release

## Pipeline over view

In order to push a whole new version of the contract you need to:

### 1. Save your change to the solidity files

### 2. Test

1. Write the tests into `apps/contracts/src/test`
2. Run the tests
`yarn test contracts`

### 3. Deploy the contract

Hardhat setup you need you need to manage
      1. create a `privatekey.secret` text file that contains your private key.

`yarn nx run contracts:deploy-<network>`

Write down your new factory address, and master common good contract addresses.

### 4. Update the subgraph

#### a. Get the contract ABIs copied over to the folder (you only need the CommonGood and CommonGoodFactory at the moment)

`yarn nx run subgraph:artifacts`

#### b. Update the config File

The Config file location is: `apps/subgraph/config/<network>.json`

1. Copy the new factory address and master common good contract addresses.
2. In this file you will also need to specify a block number, An etherscan query will provide you that `https://<netowrk>.etherscan.io/address/<address>`
Run the below command to use the config file to generate a new template file.

#### c. Plan your subgraph work

1. Determine if you really need to update any code.
2. Subgraph code is written in assembly script, it is not typescript please make yourself in the differences.
3. The graph has a codegen that process the contracts abi into assembly script classes. these will used as into to each handler you will write/change.
4. The main handler location is in `apps/subgraph/src/index.ts`
5. How the subgraph is compiled (into wasm) is determined in the subgraph.yaml format.

##### Note

You will need to install the graph cli, and authenticate with your ethereum address.

#### d. Update the subgraph Code

TBD: more work with matchstick a testing framework here.

#### e. Update the subgraph template

If you have added any new events or calls (or contracts) you will need to modify the `apps/subgraph/subgraph.template.yaml` file as well appropriately.

Run the following command to stamp the template into the final file:
`yarn nx run subgraph:prepare-rinkeby`

#### f. Build the Subgraph

`yarn nx run subgraph:codegen`
`yarn nx run subgraph:build`

#### g. Deploy to network (we are not using the hosted service anymore)

`cd apps/subgraph && graph deploy --studio -l <label e.i 0.051> <project>`

The command will provide you with HTTP and WS endpoints:

### 5. Update the Graph Client

Update `libs/shared/subgraph-client/.graphclientrc.yml` with the current subgraph endpoint:

```yml
  - name: common-good
    handler:
      graphql:
        endpoint: !SUBGRAPH_HTTP_ENDPOINT!
```

Review all `.graphql` files in `libs/shared/subgraph-client/graphql/` and make sure they comply with the new subgraph schema you have created

Run the below Command to update the shared graphql queries (used mostly by the interface app)
`yarn nx run shared-subgraph-client:graphclient`

Note
vscode with the proper graphql plugins should be able to highlight the issues however you might need to reload the vscode window to have it looking for the updated graphql schema file.

### 6. Update the Interface App

`.env` needs to include

```bash
NX_SUBGRAPH_URL=<SUBGRAPH_HTTP_ENDPOINT>
```

`apps/interface/.env` needs to include:

```bash
NEXT_PUBLIC_SUBGRAPH_URL=<SUBGRAPH_HTTP_ENDPOINT>
NEXT_PUBLIC_COMMON_GOOD_FACTORY_ADDRESS=<YOUR_NEW_COMMON_GOOD_FACTORY_ADDRESS>

```
