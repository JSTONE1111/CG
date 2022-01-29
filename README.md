# CG

This is the repository for the Common Good project

## Instructions for running the application locally (requires docker)

Inside the `docker` directory run `setup.sh` to set-up required dependencies and configuration (you only need to do this once).

To start all service run `start.sh`, to stop run `stop.sh`

The management service should be available on`localhost:3001` and the application on `localhost:3000`.

### Known issues /  Troubleshooting

* If there are errors in pulling images just retry running the script :frowning_face:

* If you can't create a safe, make sure that the the `safe-transaction-service_web` container isn't running. If not re-run it with :

`docker-compose -f build/safe-transaction-service/docker-compose.yml -f build/safe-transaction-service/docker-compose.dev.yml up -d web`



## Instructions for setting up a local development environment



Note: The setup described below assumes single judge CG processes. If you want to use Gnosis safe locally for multi-judge processes, you'll have to deploy the safe contracts and run the safe transaction services locally as well (out of scope for this document)



### Prerequisites

Ganache: `npm install -g ganache-cli`
Mongodb: If you have docker installed, you can just run  `docker run -d -p 27017:27017 --restart=always mongo`



### Local blockchain

Start a local blockchain using ganache:

`ganache-cli --mnemonic "eight hurdle ball make sustain spin south alcohol grass prefer taste camp"`

**THIS FIXED MNEMONIC IS FOR DEVELOPMENT ONLY AND SHOULD NEVER BE USED IN ANY REAL WALLET**



### Deploying Common Good contracts

Refer to instructions in [cg-contract/README.md](cg-contract/README.md)

**Note the deployed contract addresses and update api/client/management environment variables accordingly**



### Running the API service

Refer to instructions in  [api/README.md](api/README.md)



### Serving the management application

Refer to instructions in  [management/README.md](management/README.md)



### Serving the client application

Refer to instructions in  [client/README.md](client/README.md)



### Metamask configuration

0. Connect metamask to the ganache localhost network

1. Import the pledger account with the following private key (assuming you used the mnemonic above):

   `0x95e8f0aeaa40b61777d0cdf65df95972759786d0b1481d56ce60b93b2c025f1a`

      * Note: The pledger is the third (or number 2, zero-based) account created by ganache-cli. The local deployment script from step 2 already transferred tokens to this account.

   


This project was generated using [Nx](https://nx.dev).

<p style="text-align: center;"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="450"></p>

🔎 **Smart, Fast and Extensible Build System**

## Adding capabilities to your workspace

Nx supports many plugins which add capabilities for developing different types of applications and different tools.

These capabilities include generating applications, libraries, etc as well as the devtools to test, and build projects as well.

Below are our core plugins:

- [React](https://reactjs.org)
  - `npm install --save-dev @nrwl/react`
- Web (no framework frontends)
  - `npm install --save-dev @nrwl/web`
- [Angular](https://angular.io)
  - `npm install --save-dev @nrwl/angular`
- [Nest](https://nestjs.com)
  - `npm install --save-dev @nrwl/nest`
- [Express](https://expressjs.com)
  - `npm install --save-dev @nrwl/express`
- [Node](https://nodejs.org)
  - `npm install --save-dev @nrwl/node`

There are also many [community plugins](https://nx.dev/community) you could add.

## Generate an application

Run `nx g @nrwl/react:app my-app` to generate an application.

> You can use any of the plugins above to generate applications as well.

When using Nx, you can create multiple applications and libraries in the same workspace.

## Generate a library

Run `nx g @nrwl/react:lib my-lib` to generate a library.

> You can also use any of the plugins above to generate libraries as well.

Libraries are shareable across libraries and applications. They can be imported from `@temp-workspace/mylib`.

## Development server

Run `nx serve my-app` for a dev server. Navigate to http://localhost:4200/. The app will automatically reload if you change any of the source files.

## Code scaffolding

Run `nx g @nrwl/react:component my-component --project=my-app` to generate a new component.

## Build

Run `nx build my-app` to build the project. The build artifacts will be stored in the `dist/` directory. Use the `--prod` flag for a production build.

## Running unit tests

Run `nx test my-app` to execute the unit tests via [Jest](https://jestjs.io).

Run `nx affected:test` to execute the unit tests affected by a change.

## Running end-to-end tests

Run `ng e2e my-app` to execute the end-to-end tests via [Cypress](https://www.cypress.io).

Run `nx affected:e2e` to execute the end-to-end tests affected by a change.

## Understand your workspace

Run `nx graph` to see a diagram of the dependencies of your projects.

## Further help

Visit the [Nx Documentation](https://nx.dev) to learn more.

## ☁ Nx Cloud

### Distributed Computation Caching & Distributed Task Execution

<p style="text-align: center;"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-cloud-card.png"></p>

Nx Cloud pairs with Nx in order to enable you to build and test code more rapidly, by up to 10 times. Even teams that are new to Nx can connect to Nx Cloud and start saving time instantly.

Teams using Nx gain the advantage of building full-stack applications with their preferred framework alongside Nx’s advanced code generation and project dependency graph, plus a unified experience for both frontend and backend developers.

Visit [Nx Cloud](https://nx.app/) to learn more.
