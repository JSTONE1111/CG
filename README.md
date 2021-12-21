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

## Instructions for setting up a local development environment (deprecated)

### Prerequisites

Ganache: `npm install -g ganache-cli`
Mongodb: If you have docker installed, you can just run  `docker run -d -p 27017:27017 --restart=always mongo`

### Running the application

0. Assuming `$BASE` is the repo root directory (this directory)

1. Start a local blockchain using ganache:

   `ganache-cli --mnemonic "eight hurdle ball make sustain spin south alcohol grass prefer taste camp"`

   **THIS FIXED MNEMONIC IS FOR DEVELOPMENT ONLY AND SHOULD NEVER BE USED IN ANY REAL WALLET**

2. In a new shell, deploy the factory contract and a demo pledge token

   ```bash
   cd ${BASE}/cg-contract
   yarn deploy:local
   ```

   1. copy the addresses to the `.env` files in the backend and frontend projects

3. Deploy a new common good using the following command

   ```bash
   cd ${BASE}/api
   yarn createCG
   ```

   * This will deploy a new common good and update its metadata in the database
   * Note the new CG address (should be used in the client application)

4. Run the backend server

   ```bash
   cd ${BASE}/api
   yarn start
   ```

5. In a new shell, start the FE development server and serve the app

   ```bash
   cd ${BASE}/client
   yarn start
   ```

6. Point your browser to <http://localhost:3000/common-good/CG_ADDRESS>, where `CG_ADDRESS` is the address from step 3

7. Connect metamask to the ganache localhost network

   1. Import the pledger account with the following key:

   `0x95e8f0aeaa40b61777d0cdf65df95972759786d0b1481d56ce60b93b2c025f1a`

      * Note: The pledger is the third (or number 2, zero-based) account created by ganache-cli. The local deployment script from step 2 already transferred tokens to this account.

8. Pledge away!

## Instructions for working with Ropsten testnet

Instructions are basically the same except factory and pledge token addresses change. See `api/.env.ropsten` for the correct addresses.

Also, the backend .env file should include the following environment variables (**do not commit private keys**):

```bash
### DON'T COMMIT PRIVATE KEYS!
OWNER_PRIVATE_KEY=<REPLACE WITH AN ACTUAL ROPSTEN ACCOUNT>
DEV_JUDGE_ADDRESS=<REPLACE WITH AN ACTUAL ROPSTEN ACCOUNT>
```
