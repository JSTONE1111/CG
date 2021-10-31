import dotenv from "dotenv";
dotenv.config();
const { MONGO_URL, MONGO_DATABASE, WEB3_NODE_PROVIDER, GANACHE_MNEMONIC, OWNER_PRIVATE_KEY, DEV_JUDGE_ADDRESS } = process.env;

import mongoose from "mongoose";
import moment from "moment";
import Web3 from "web3";
import HDWalletProvider from "@truffle/hdwallet-provider";
import { CommonGoodContract } from "../src/service/contracts";
import * as cgDataService from "../src/database/service/commonGood";
import { startWeb3Service } from "../src/service/contracts/web3";
import { CreateCommonGoodInput } from "../src/service/contracts/types";
import { CGMetadata } from "../src/types" 

const main = async () => {
    // This is for local dev (with ganache). For staging/production don't pass a provider
    let provider = null;

    if (process.env.NODE_ENV === "development") {
        if (GANACHE_MNEMONIC) {
            console.log(`Using ganache mnemonic on ${WEB3_NODE_PROVIDER} (should be localhost!)`)
            provider = new HDWalletProvider({
                mnemonic: GANACHE_MNEMONIC,
                providerOrUrl: new Web3.providers.HttpProvider(WEB3_NODE_PROVIDER),
            });
        } else {
            console.log(`Using private key on ${WEB3_NODE_PROVIDER}`)
            provider = new HDWalletProvider({
                privateKeys: [OWNER_PRIVATE_KEY],
                providerOrUrl: new Web3.providers.HttpProvider(WEB3_NODE_PROVIDER),
            });
        }
    }
    const web3 = startWeb3Service(provider);

    const accounts = await web3.eth.getAccounts();

    const owner = accounts[0];
    const judge = accounts[1] || DEV_JUDGE_ADDRESS;

    console.log(`Owner ${owner}\njudge ${judge} `);

    const contractData: CreateCommonGoodInput = {
        owner: owner,
        judge: judge,
        processDueTime: moment().add(5, "days").toDate().valueOf(),  // TODO 
        minPledgeDueTime: moment().add(2, "days").toDate().valueOf(),
        minPledge: 50000000,
        conditionDataId: "0x0000000000000000000000000000000000000000000000000000000000000123",
    }

    const DEPLOY_CONTRACT = true;
    const address = DEPLOY_CONTRACT ? await deployContract(contractData) : '0xc557acc3c506D48519a9e03D2673e2AD9338e1f5';
    console.log(`New common good address = ${address}`);

    const metadata: CGMetadata = {
        title: "Ethereum-Near Bridge",
        description: "Develop a bridge between Ethereum and Near protocols",
        objectives: "1. Build a brige 2. format this string 3. profit"
    }

    await saveMetadata(address, metadata);
    console.log("Done!");
}


const deployContract = async (data) => {
    console.log(`Deploying common good`);
    const response = await CommonGoodContract.createCommonGood(data);
    console.log(response)
    const address = response.events?.CommonGoodCreated?.returnValues?.newCommonGood;
    return address;
};

const saveMetadata = async (address, data) => {
    console.log(`Updating metadata in database ${MONGO_DATABASE}`);

    mongoose.set('useCreateIndex', true);
    await mongoose.connect(MONGO_URL + MONGO_DATABASE, { useNewUrlParser: true, useUnifiedTopology: true });
    const db = mongoose.connection;
    const existing = await cgDataService.get(address);
    if (existing) {
        console.log(`metadata ${existing}`);
        await cgDataService.update(address, data);
    } else {
        await cgDataService.create(address, data);
    }
    await db.close();
}

main()
    .then(() => {
        process.exit(0);
    })
    .catch(err => {
        console.error(err);

    });
