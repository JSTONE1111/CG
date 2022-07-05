# CommonGood

This is the repository for the Common Good project
This project was generated using [Nx](https://nx.dev).

<p style="text-align: center;"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="450"></p>


### Deploying Common Good contracts

Refer to instructions in [contract/README.md](libs/shared/contracts/README.md)

**Note the deployed contract addresses and update api/client/management environment variables accordingly**



### Running the API service

Refer to instructions in  [api/README.md](apps/api/README.md)



### Serving the management application

Refer to instructions in  [management/README.md](apps/management/README.md)


### Serving the client application

Refer to instructions in  [client/README.md](apps/client/README.md)


## Instructions for running the application locally (requires docker)

Inside the `docker` directory run `setup.sh` to set-up required dependencies and configuration (you only need to do this once).

To start all service run `start.sh`, to stop run `stop.sh`

The management service should be available on`localhost:3001` and the application on `localhost:3000`.

### Known issues /  Troubleshooting

* If there are errors in pulling images just retry running the script :frowning_face:

## Instructions for setting up a local development environment

Note: The setup described below assumes single judge CG processes.

### Prerequisites

Ganache: `npm install -g ganache-cli`
Mongodb: If you have docker installed, you can just run  `docker run -d -p 27017:27017 --restart=always mongo`



### Local blockchain

Start a local blockchain using ganache:

`ganache-cli --mnemonic "eight hurdle ball make sustain spin south alcohol grass prefer taste camp"`

**THIS FIXED MNEMONIC IS FOR DEVELOPMENT ONLY AND SHOULD NEVER BE USED IN ANY REAL WALLET**



### Metamask configuration

0. Connect metamask to the ganache localhost network

1. Import the pledger account with the following private key (assuming you used the mnemonic above):

   `0x95e8f0aeaa40b61777d0cdf65df95972759786d0b1481d56ce60b93b2c025f1a`

      * Note: The pledger is the third (or number 2, zero-based) account created by ganache-cli. The local deployment script from step 2 already transferred tokens to this account.

## 3rd party library patches

- ### nx-hardhat

  1. Added a `run` executor for the `hardhat run` command. It takes a `script` option, which is the path to the script relative to the project folder.
  Additionally, the script and other parameters can be set in the command options in the `project.json`.

      Examples:
      - `yarn nx run contracts:run --script ./scripts/foo.ts --network rinkeby`
      - ```
        "run-foo": {
          "executor": "nx-hardhat:run",
          "options": {
            "script": "./scripts/foo.ts",
            "network": "rinkeby"
          }
        }
        ```
      