# Synch Contract Abis with subgraph schema

## Requirements

- `config/rinkeby.json` must contains all data templated data that is required byt the `subgraph.template.yaml`:
  - The contracts addresses.
  - The network
  - The abi files.
  - The mapping entry file.

## For Rinkeby

- `yarn nx run subgraph:run-rinkeby` does the following:
  - execute hardhat to generate the most recent apis and place them in the `abis` folder locally.
  - generates the `subgraph.yaml` using the `subgraph.template.yaml` file and `config/rinkeby.json`.
  - runs the `graph codegen` to create the generated assembly script interface for the subgraph.
  - runs `graph deploy --node https://api.thegraph.com/deploy/ amosel/daostack-common-good`

## Deploying on the networks

```bash
cd apps/subgraph &&
graph deploy --studio -l 0.049 amos-common-good
```
