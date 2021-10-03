import express from "express";
import moment from 'moment';
import request from 'supertest';
import commonGood from "../../src/router/commonGood";
import * as Service from '../../src/service/contracts/commonGood';

const app = express();
app.use(express.json());
app.use(commonGood);

const mockData = () => {
    return {
        judge: "Dredd",
        processDueTime: moment().add(5, 'days').toDate(),
        minPledgeDueTime: moment().add(2, 'days').toDate(),
        minPledge: 50000000,
        pledgeTokenAmount: 90000000000000
    }
}

describe("Common Good", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });
    describe("Create", () => {
        jest.spyOn(Service, "createCommonGood").mockImplementation(() => {
            return Promise.resolve("");   // TODO 
        });

        test("Happy Path", async () => {
            const payload = mockData();
            const res = await request(app)
                .post("/cg/single/create")
                .send(payload);

            try {
                expect(res.statusCode).toBe(200);
                expect(Service.createCommonGood).toBeCalledTimes(1);
                expect(Service.createCommonGood).toHaveBeenCalledWith({
                    judge: payload.judge,
                    processDueTime: payload.processDueTime.valueOf(),
                    minPledgeDueTime: payload.minPledgeDueTime.valueOf(),
                    minPledge: payload.minPledge,
                    pledgeTokenAmount: payload.pledgeTokenAmount,
                    conditionDataId: "0x20160528"
                });
    
                } catch (error) {
                console.log(res.text)
                throw error;
            }
        });

        test("Due time passed", async () => {
            const payload = mockData();
            payload.processDueTime = moment().subtract(1, 'days').toDate();
            const res = await request(app)
                .post("/cg/single/create")
                .send(payload);

            try {
                expect(res.statusCode).toBe(400);
                expect(res.body.errors[0].param).toBe("processDueTime");
                } catch (error) {
                console.log(res.text)
                throw error;
            }
        });
    });

    describe("Pledge", () => {
        jest.spyOn(Service, "pledge").mockImplementation(() => {
            return Promise.resolve("");   // TODO 
        });

        test("Happy Path", async () => {

            const payload = {
                amount: 1
            };

            const res = await request(app)
                .post("/cg/single/pledge")
                .send(payload);

            expect(res.statusCode).toBe(200);
        });
    });

    test.todo("judgeSuccess");
    test.todo("withdrawPledge");
    test.todo("redeem");
    test.todo("isProcessTimedOut");
    test.todo("isMinPledgeTimedOut");

});
