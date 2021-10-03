import express from "express";
import moment from "moment";
import request from "supertest";
import commonGood from "../../src/router/commonGood";
import * as Service from "../../src/service/contracts/commonGood";

const app = express();
app.use(express.json());
app.use(commonGood);

const mockData = () => {
    return {
        judge: "0xCd2a3d9f938e13Cd947eC05ABC7fe734df8DD826",
        processDueTime: moment().add(5, "days").toDate(),
        minPledgeDueTime: moment().add(2, "days").toDate(),
        minPledge: 50000000,
        pledgeTokenAmount: 90000000000000,
    };
};

describe("Common Good", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });
    describe("Create", () => {
        jest.spyOn(Service, "createCommonGood").mockImplementation(() => {
            return Promise.resolve(""); // TODO
        });

        test("Happy Path", async () => {
            const payload = mockData();
            const res = await request(app).post("/cg/single/create").send(payload);

            try {
                expect(res.statusCode).toBe(200);
                expect(Service.createCommonGood).toBeCalledTimes(1);
                expect(Service.createCommonGood).toHaveBeenCalledWith({
                    judge: payload.judge,
                    processDueTime: payload.processDueTime.valueOf(),
                    minPledgeDueTime: payload.minPledgeDueTime.valueOf(),
                    minPledge: payload.minPledge,
                    pledgeTokenAmount: payload.pledgeTokenAmount,
                    conditionDataId: "0x20160528",
                });
            } catch (error) {
                console.log(res.text);
                throw error;
            }
        });

        const cases = [
            ["judge", "Dredd"],
            ["processDueTime", moment().subtract(1, "days").toDate()],
            ["minPledgeDueTime", moment().subtract(1, "days").toDate()],
            ["minPledge", "-10"],
            ["pledgeTokenAmount", "-10"],
        ];
        describe("Validation errors", () => {
            test.concurrent.each(cases)(
                "given param %p with value %p, validation should fail",
                async (fieldName: string, value) => {
                    const payload = mockData();
                    payload[fieldName] = value;
                    const res = await request(app)
                        .post("/cg/single/create")
                        .send(payload);
                    try {
                        expect(res.statusCode).toBe(400);
                        expect(res.body.errors[0].param).toBe(fieldName);
                    } catch (error) {
                        console.log(res.text);
                        throw error;
                    }
                }
            );
        });

        test("Process due time is before min pledge time", async () => {
            const payload = mockData();
            payload.processDueTime = moment().add(1, "days").toDate();
            payload.minPledgeDueTime = moment().add(2, "days").toDate();
            const res = await request(app).post("/cg/single/create").send(payload);

            try {
                expect(res.statusCode).toBe(400);
                expect(res.body.errors[0].param).toBe("processDueTime");
            } catch (error) {
                console.log(res.text);
                throw error;
            }
        });
    });

    describe("Pledge", () => {
        jest.spyOn(Service, "pledge").mockImplementation(() => {
            return Promise.resolve(""); // TODO
        });

        test("Happy Path", async () => {
            const payload = {
                amount: 1,
            };

            const res = await request(app).post("/cg/single/pledge").send(payload);

            expect(res.statusCode).toBe(200);
        });
    });

    test.todo("judgeSuccess");
    test.todo("withdrawPledge");
    test.todo("redeem");
    test.todo("isProcessTimedOut");
    test.todo("isMinPledgeTimedOut");
});
