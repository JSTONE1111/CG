import request from 'supertest';
import express from "express";
import commonGood from "../../src/router/commonGood";

const app = express();
app.use(express.json());
app.use(commonGood);

// TODO pre/post test cleanups / app restart ?

// jest.setTimeout(30000)
describe("API", () => {
    describe("Common Good", () => {
        test("Create", async () => {
            const payload = {
                judgeAddress: "hey",
                processDueTime: "2021/01/01",
                minPledgeDueTime: "2021/01/01",
                minPledge: "2021/01/01",
                tokenSymbol: "sym",
                tokenName: "hello"
            };

            const res = await request(app)
                .post("/cg/single/create")
                .send(payload);

            expect(res.statusCode).toBe(200);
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
