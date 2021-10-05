import request from 'supertest';
import express from "express";
import moment from 'moment';

import commonGood from "../../src/router/commonGood";
import { prefix } from "../../src/router/commonGood";

import { CGCreateRequest } from "../../src/types";
import * as web3Service from '../../src/service/contracts/web3';

const app = express();
app.use(express.json());
app.use(commonGood);

describe("API", () => {
    describe("Common Good", () => {
        // let pledgeTokenAddress: string;
        let contractAddress: string;

        test("Create", async () => {
            const [owner, judge] = await web3Service.web3.eth.getAccounts();
            const payload: CGCreateRequest = {
                judge: judge,
                processDueTime: moment().add(5, 'days').toDate(),
                minPledgeDueTime: moment().add(1, 'days').toDate(),
                minPledge: 50000000,
                pledgeTokenAmount: 90000000000000,
                conditionDataId: "0x20160528"
            };

            const res = await request(app)
                .post("/commongood/create")
                .send(payload);

            try {
                expect(res.statusCode).toBe(200);
                expect(res.body.initialiser).toBe(owner);
                expect(res.body.newCommonGood).toBeTruthy();        //  TODO: validate ETH address
                expect(res => res.body.conditionDataId.startsWith(payload.conditionDataId));

                contractAddress = res.body.newCommonGood;

                /// TODO: get the pledgeTokenAddress and use it to approve pledging more than 0 tokens
            } catch (error) {
                console.log(res.text)
                throw error;
            }
        });


        test("Get", async () => {
            const res = await request(app)
                .get(`${prefix}/${contractAddress}`);
            try {
                expect(res.statusCode).toBe(200);
            } catch (error) {
                console.log(res.text)
                throw error;
            }
        });

        test("Pledge", async () => {
            const [_owner, _judge, pledger] = await web3Service.web3.eth.getAccounts();
            // let pledger = "";
            const payload = {
                amount: 0,  // TODO
                pledger: pledger
            };

            // Approve allowance for spender (pledgeTokenAddress)
            // approve = async (addr, value) => {
            //     await this.state.token.methods.approve(addr, value, {from: account}).call();
            //   };

            const res = await request(app)
                .post(`${prefix}/${contractAddress}/pledge`)
                .send(payload);

            expect(res.statusCode).toBe(200);
        });
        test.todo("judgeSuccess");
        test.todo("withdrawPledge");
        test.todo("redeem");
        test.todo("isProcessTimedOut");
        test.todo("isMinPledgeTimedOut");
    })
});
