import express from "express";
import moment from 'moment';
import request from 'supertest';
import commonGood, { prefix } from "../../src/router/commonGood";
import { CGCreateRequest } from "../../src/types";

const app = express();
app.use(express.json());
app.use(commonGood);

/*
🚀 ~ network, accounts test [
  '0xDDba00dC741320c271bbaF213b04859D785a00D7',
  '0x6a22EFba7Cfa9ee1bF835235457AF9d92c3aE090',
  '0xC77799292F9400c757e1C639A4e09882cB1718b8',
  '0xa25A0EFB237C78132fFa6e17f48c7ABF9fd9163B',
  '0x5f5141f01C6aDf3c09AbC20FF73da1eE09dA11Ec',
  '0xB938E229A109d0A8CF9E0e950DE76FeC58545BaC',
  '0xcA3d40299b7Ba0f368ED270b00852c370F43D8c9',
  '0xe8e076251B4b79c13ed0Ee4C0Afd0e89464AC8E1',
  '0x2cB36376C9bA6F59acec7c5840236241Fc8d36E4',
  '0xF38A4fccC81F3273aDE135970A2F601140e5d27B'
]
*/

const pledger = "0xDDba00dC741320c271bbaF213b04859D785a00D7"
const judge = "0x6a22EFba7Cfa9ee1bF835235457AF9d92c3aE090";
const owner = "0xC77799292F9400c757e1C639A4e09882cB1718b8";

const createEndPoint = `${prefix}/create`;

describe("API", () => {
    describe("Common Good", () => {
        // let pledgeTokenAddress: string;
        let contractAddress: string;

        test("Create", async () => {
            const payload: CGCreateRequest = {
                owner: owner,
                judge: judge,
                processDueTime: moment().add(5, 'days').toDate(),
                minPledgeDueTime: moment().add(1, 'days').toDate(),
                minPledge: 50000000,
                pledgeTokenAmount: 90000000000000,
                conditionDataId: "0x20160528"
            };

            const res = await request(app)
                .post(createEndPoint)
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
            const payload = {
                amount: 1,  // TODO
                pledger: pledger
            };

            // Approve allowance for spender (pledgeTokenAddress)
            // approve = async (addr, value) => {
            //     await this.state.token.methods.approve(addr, value, {from: account}).call();
            //   };

            const res = await request(app)
                .post(`${prefix}/${contractAddress}/pledge/deposit`)
                .send(payload);

            expect(res.statusCode).toBe(200);
        });
        test.todo("judgeSuccess");
        test.todo("withdrawPledge");
        test.todo("isProcessTimedOut");
        test.todo("isMinPledgeTimedOut");
    })
});
