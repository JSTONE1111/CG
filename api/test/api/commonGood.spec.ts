import express from "express";
import moment from "moment";
import { CGGetResponse } from "src/types";
import request from "supertest";
import commonGood, { prefix } from "../../src/router/commonGood";
import * as Service from "../../src/service/contracts/commonGood";
import mongoose from 'mongoose';

import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());
app.use(commonGood);
    

 
describe("Common Good", () => {
    let db;
   
    beforeAll(async () => {
        await mongoose.connect(process.env.MONGO_URL + process.env.MONGO_DATABASE,{useNewUrlParser: true, useUnifiedTopology: true });
        db = mongoose.connection;
        console.log(`Connected to ${process.env.MONGO_DATABASE} database`)
     });
    
     afterAll(async () => {
        await db.dropDatabase();
        await db.close();
        console.log("Disconnected from db")
     });
    
    beforeEach(() => {
        jest.clearAllMocks();
    });
    const address = "0xCd2a3d9f938e13Cd947eC05ABC7fe734df8DD826";

    describe("Create", () => {
        const createEndPoint = `${prefix}/create`;
        const mockData = () => {
            return {
                judge: "0xCd2a3d9f938e13Cd947eC05ABC7fe734df8DD826",
                processDueTime: moment().add(5, "days").toDate(),
                minPledgeDueTime: moment().add(2, "days").toDate(),
                minPledge: 50000000,
                pledgeTokenAmount: 90000000000000,
                conditionDataId: "0x20160528",
                metadata: { title: "title", description: "desc", objectives: "1. one 2. two" }
            };
        };

        jest.spyOn(Service, "createCommonGood").mockImplementation(() => {
            return Promise.resolve({
                events: { CommonGoodCreated: { returnValues: { newCommonGood: "0xCd2a3d9f938e13Cd947eC05ABC7fe734df8DD826" } } }
            });
        });

        test("Happy Path", async () => {
            const payload = mockData();
            const res = await request(app).post(createEndPoint).send(payload);

            try {
                expect(res.statusCode).toBe(200);
                expect(Service.createCommonGood).toBeCalledTimes(1);
            } catch (error) {
                console.log(res.text);
                throw error;
            }
        });

        describe("Validation errors", () => {
            const cases = [
                ["judge", "Dredd"],
                ["processDueTime", moment().subtract(1, "days").toDate()],
                ["minPledgeDueTime", moment().subtract(1, "days").toDate()],
                ["minPledge", "-10"],
                ["pledgeTokenAmount", "-10"],
            ];
            test.concurrent.each(cases)(
                "%p with value %p",
                async (fieldName: string, value) => {
                    const payload = mockData();
                    payload[fieldName] = value;
                    const res = await request(app)
                        .post(createEndPoint)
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
            const res = await request(app).post(createEndPoint).send(payload);

            try {
                expect(res.statusCode).toBe(400);
                expect(res.body.errors[0].param).toBe("processDueTime");
            } catch (error) {
                console.log(res.text);
                throw error;
            }
        });

        describe("Service errors", () => {
            const cases = [             // Do we need multiple errors?
                ["Error 1", "Error 1 message"],
                ["Error 2", "Error 2 message"],
            ];
            test.concurrent.each(cases)(
                "When creation fails due to %p, error response should be %p",
                async (_desc: string, response: string) => {
                    jest.spyOn(Service, "createCommonGood").mockImplementation(() => {
                        throw Error(response);
                    });
                    const payload = mockData();
                    const res = await request(app)
                        .post(createEndPoint)
                        .send(payload);
                    try {
                        expect(res.statusCode).toBe(500);
                        expect(res.body.errors[0]).toBe(response);
                    } catch (error) {
                        console.log(res.text);
                        throw error;
                    }
                }
            );
        });
    });

    describe("Get", () => {
        const mockContract : CGGetResponse = {
            status: "",
            judge: "contract.judge",
            processDueTime: moment().add(5, "days").unix(),
            minPledge: 100,
            minPledgeDueTime: moment().add(1, "days").unix(),
            totalPledge: 10000,
            initialiser: "static",
            metadata: {
                title: "string",
                description: "desc",
                objectives: "1. one 2. two"

            }
        };

        jest.spyOn(Service, "getCommonGood").mockImplementation(() => {
            return Promise.resolve(mockContract);
        });

        test("Happy Path", async () => {
            const res = await request(app).get(`${prefix}/${address}`);
            expect(res.statusCode).toBe(200);
            expect(res.body.status).toBe(mockContract.status);
            expect(res.body.judge).toBe(mockContract.judge);
            expect(res.body.processDueTime).toBe(mockContract.processDueTime);
            expect(res.body.minPledge).toBe(mockContract.minPledge);
            expect(res.body.minPledgeDueTime).toBe(mockContract.minPledgeDueTime);
            expect(res.body.totalPledge).toBe(mockContract.totalPledge);
        });

        test("Validation errors", async () => {
            const res = await request(app).get(`${prefix}/90210`);
            expect(res.statusCode).toBe(400);
        });

    });

<<<<<<< HEAD
=======
    describe("Pledge", () => {
        const pledgeEndPoint = `${prefix}/${address}/pledge/deposit`;
        const mockData = () => {
            return {
                amount: 1,
                pledger: address
            };
        };
        jest.spyOn(Service, "pledge").mockImplementation(() => {
            return Promise.resolve(true); // TODO
        });
        jest.spyOn(Service, "approve").mockImplementation(() => {
            return Promise.resolve(true); // TODO
        });

        test("Happy Path", async () => {
            const res = await request(app).post(pledgeEndPoint).send(mockData());
            expect(res.statusCode).toBe(200);
            expect(res.body).toBe(true);
            expect(Service.approve).toBeCalledTimes(1);
            expect(Service.pledge).toBeCalledTimes(1);
            // TODO - import jest-extended
            // expect(Service.approve).toHaveBeenCalledBefore(Service.pledge);
        });

        describe("Validation errors", () => {
            const cases = [
                ["amount", "-10"],
                ["pledger", "Heath"],
            ];
            test.concurrent.each(cases)(
                "%p with value %p",
                async (fieldName: string, value) => {
                    const payload = mockData();
                    payload[fieldName] = value;
                    const res = await request(app).post(pledgeEndPoint).send(payload);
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

        test("Pledge failure", async () => {
            jest.spyOn(Service, "pledge").mockImplementation(() => {
                return Promise.resolve(false);
            });
    
            const res = await request(app).post(pledgeEndPoint).send(mockData());
            expect(res.statusCode).toBe(200);
            expect(res.body).toBe(false);
        });

        test("Approve failure", async () => {
            jest.spyOn(Service, "pledge").mockImplementation(() => {
                return Promise.resolve(false);
            });
    
            // TODO - add approval error message
            const res = await request(app).post(pledgeEndPoint).send(mockData());
            expect(res.statusCode).toBe(200);
            expect(res.body).toBe(false);
        });

        test("Service error", async () => {
            jest.spyOn(Service, "pledge").mockImplementation(() => {
                throw Error("error")
            });
    
            const res = await request(app).post(pledgeEndPoint).send(mockData());
            expect(res.statusCode).toBe(500);
            expect(res.body.errors[0]).toBe("error");
});
    });

>>>>>>> ac7a39e (Database integration (WIP))
    test.todo("judgeSuccess");
    test.todo("withdrawPledge");
    test.todo("isProcessTimedOut");
    test.todo("isMinPledgeTimedOut");
});


