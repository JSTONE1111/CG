import dotenv from "dotenv";
dotenv.config();
const { MONGO_URL, WEB3_NODE_PROVIDER, GANACHE_MNEMONIC, OWNER_PRIVATE_KEY, DEV_JUDGE_ADDRESS } = process.env;

import mongoose from "mongoose";
import moment from "moment";
import Web3 from "web3";
import HDWalletProvider from "@truffle/hdwallet-provider";
import { CommonGoodContract } from "../service/contracts";
import * as cgDataService from "../database/service/commonGood";
import { startWeb3Service } from "../service/contracts/web3";
import { CreateCommonGoodInput } from "../service/contracts/types";
import { CGMetadata } from "../types" 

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
        processDueTime: moment().add(5, "days").unix(),  // TODO 
        minPledgeDueTime: moment().add(2, "days").unix(),
        minPledge: 50000000,
        conditionDataId: "0x0000000000000000000000000000000000000000000000000000000000000123",
    }

    const DEPLOY_CONTRACT = true;
    const address = DEPLOY_CONTRACT ? await deployContract(contractData) : '0xaB076a7798C4999123095c9d50BC4F475891C499';
    console.log(`New common good address = ${address}`);

    const metadata: CGMetadata = {
        title: "Ethereum-Near Bridge",
        description: "Develop a bridge between Ethereum and Near protocols",
        objectives: "1. Build a brige 2. format this string 3. profit",
        projectChannel: "discord.gg/aglkj120234"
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
    console.log(`Updating metadata in database ${MONGO_URL}`);

    mongoose.set('useCreateIndex', true);
    await mongoose.connect(MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true });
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
