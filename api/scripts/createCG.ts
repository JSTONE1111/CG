import moment from "moment";
import mongoose from 'mongoose';
import dotenv from "dotenv";
dotenv.config();

import { CommonGoodContract } from "../src/service/contracts";
import * as cgDataService from "../src/database/service/commonGood";
// import startDatabase from "../src/database";
import { startWeb3Service } from "../src/service/contracts/web3";


const deployContract = async (data) => {
    console.log(`Deploying common good \n data = ${data}`);

    const response = await CommonGoodContract.createCommonGood(data);
    console.log(response);
    const address = response.events?.CommonGoodCreated?.returnValues?.newCommonGood;
    return address;
};

const main = async () => {
    // var args = process.argv.slice(2);

    await mongoose.connect(process.env.MONGO_URL + process.env.MONGO_DATABASE, { useNewUrlParser: true, useUnifiedTopology: true });
    const db = mongoose.connection;
    console.log(`Connected to ${process.env.MONGO_DATABASE} database`)
    const web3 = startWeb3Service();

    const accounts = await web3.eth.getAccounts();

    const owner = accounts[0];
    const judge = accounts[1];

    console.log(`Owner ${owner}\njudge ${judge} `);

    let data = {
        owner: owner,
        judge: judge,
        processDueTime: moment().add(5, "days").toDate().valueOf(),  // TODO 
        minPledgeDueTime: moment().add(2, "days").toDate().valueOf(),
        minPledge: 50000000,
        conditionDataId: "0x0000000000000000000000000000000000000000000000000000000000000123",
        metadata: {
            title: "Ethereum-Near Bridge",
            description: "Develop a bridge between Ethereum and Near protocols",
            objectives: "1. Build a brige 2. format this string 3. profit"
        }
    }


    const address = await deployContract(data);
    console.log(`New common good address = ${address}`);
    console.log(`Updating metadata in database ${process.env.MONGO_DATABASE}`);

    const existing = await cgDataService.get(address);
    if (existing) {
        console.log(`metadata ${existing}`);
        await cgDataService.update(address, data);
    } else {
        await cgDataService.create(address, data);
    }
    console.log("Closing db connection ");
    await db.close();
    console.log("Done!");

}

main()
    .then(text => {
        console.log("Bye");
    })
    .catch(err => {
        console.error(err);

    });
