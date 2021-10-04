import request from 'supertest';
import express from "express";
import moment from 'moment';

import commonGood from "../../src/router/commonGood";
import { CGCreateRequest } from "../../src/types";
import * as web3Service from '../../src/service/contracts/web3';

const app = express();
app.use(express.json());
app.use(commonGood);

// TODO pre/post test cleanups / app restart ?

describe("API", () => {
    describe("Common Good", () => {
        test("Create", async () => {
            const currentTime = await web3Service.getBlockCurrentTime();
            const [_, judge] = await web3Service.web3.eth.getAccounts();
            const payload: CGCreateRequest = {
                judge: judge,
                processDueTime: moment(currentTime).toDate(),
                minPledgeDueTime: moment(currentTime).add(1, 'days').toDate(),
                minPledge: 50000000,
                pledgeTokenAmount: 90000000000000
            };

            const res = await request(app)
                .post("/cg/single/create")
                .send(payload);

            try {
                expect(res.statusCode).toBe(200);
            } catch (error) {
                console.log(res.text)
                throw error;
            }
        });

        test("Pledge", async () => {
            const payload = {
                amount: 1
            };

            const res = await request(app)
                .post("/cg/single/pledge")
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
