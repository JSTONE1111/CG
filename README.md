# CG
This is the repository for the Common Good project

## Instructions for setting up a local development environment (WIP)

### Prerequisites

Ganache: `npm install -g ganache-cli`
Mongodb: If you have docker installed, you can just run  `docker run -d -p 27017:27017 --restart=always mongo`

### Runnning the application

0. Assuming `$BASE` is the repo root directory (this directory)

1. Start a local blockchain using ganache: 

   `ganache-cli --mnemonic "eight hurdle ball make sustain spin south alcohol grass prefer taste camp"`

   **THIS FIXED MNEMONIC IS FOR DEVELOPMENT ONLY AND SHOULD NEVER BE USED IN ANY REAL WALLET**

2. In a new shell, deploy the factory contract and a demo pledge token

   ```
   cd ${BASE}/cg-contract
   yarn deploy:local
   ```

   1. copy the addresses to the `.env` files in the backend and frontent projects

3. Deploy a new common good using the following command

   ```
   cd ${BASE}/api
   yarn createCG
   ```

   * This will deploy a new common good and update its metadata in the database
   * Note the new CG address (should be used in the client application)

4. Run the backend server

   ```
   cd ${BASE}/api
   yarn start
   ```

5. In a new shell, start the FE development server and serve the app

   ```
   cd ${BASE}/client
   yarn start
   ```

6. Point your browser to <http://localhost:3000/common-good/CG_ADDRESS>, where `CG_ADDRESS` is the address from step 3

7. Connect metamask to the ganache localhost network

   1. Import the pledger account with the following key:

   `0x95e8f0aeaa40b61777d0cdf65df95972759786d0b1481d56ce60b93b2c025f1a`

      *	Note: The pledger is the third (or number 2, zero-based) account created by ganache-cli. The local deployment script from step 2 already transferred tokens to this account. 

8. Pledge away!



## Instructions for working with Ropsten testnet

Instructions are basically the same except factory and pledge token addresses change. See `api/.env.ropsten` for the correct addresses.

Also, the backend .env file should include the following environment variables (**do not commit private keys**):

```
### DON'T COMMIT PRIVATE KEYS!
OWNER_PRIVATE_KEY=<REPLACE WITH AN ACTUAL ROPSTEN ACCOUNT>
DEV_JUDGE_ADDRESS=<REPLACE WITH AN ACTUAL ROPSTEN ACCOUNT>
```

