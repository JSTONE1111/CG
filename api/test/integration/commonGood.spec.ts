import express from "express";
import moment from 'moment';
import request from 'supertest';
import commonGood, { prefix } from "../../src/router/commonGood";
import { CGCreateRequest } from "../../src/types";

import * as web3Service from '../../src/service/contracts/web3';

const app = express();
app.use(express.json());
app.use(commonGood);

const accounts = [
    '0x94C7C67279c2D917F7eCF19d0477E4124baE7414',
    '0xAfD55cFEC1310cE4a7BaFFfeF066Ae61705EF16d',
    '0x8E9E584aFB26B703c55cAfE061074A1943C95743',
    '0xb566403C27e0e61659930a281fA6BBcd2b4e45cc',
    '0x4253F048c90aa52F5a8dF88F03BEb177BEF868EA',
    '0x258CAA316E906088d1Cb7855ccf422C65a405B55',
    '0x48Bc07528dDe564D954aBbc8051126eD74767db3',
    '0xAbF6C800Da8fBCdB2F637bC271145cA96bDFD47A',
    '0x8C97CF9823a571f09a28926Be68D9d30DA0F6d0e',
    '0x182Ce5D5096FA5cd5eda621F7D4B6b8d2Bc45082'
];

const [owner, judge, pledger] = accounts;

const createEndPoint = `${prefix}/create`;

const cgState = async (address) => {
    const contract = web3Service.getCommonGoodContract(address);
    const totalPledge = await contract.methods.totalPledge().call();

    return {
        totalPledge
    };
};

const tokenState = async () => {
    const pledgeTokenContract = web3Service.getPledgeToken();
    const totalSupply = await pledgeTokenContract.methods.totalSupply().call();
    const ownerBalance = await pledgeTokenContract.methods.balanceOf(owner).call();
    const pledgerBalance = await pledgeTokenContract.methods.balanceOf(pledger).call();

    return {
        pledgeTokenContract,
        totalSupply,
        ownerBalance,
        pledgerBalance
    };
}

describe("Common Good", () => {
    let contractAddress: string;

    test("Test 1", async () => {
        const payload: CGCreateRequest = {
            owner: owner,
            judge: judge,
            processDueTime: moment().add(5, 'days').toDate(),
            minPledgeDueTime: moment().add(1, 'days').toDate(),
            minPledge: 50000000,
            pledgeTokenAmount: 90000000000000,
            conditionDataId: "0x20160528",
            metadata: { title: 'title', description: 'description', objectives: "1. one 2. two" }
        };

        try {
            let res = await request(app)
                .post(createEndPoint)
                .send(payload);

            expect(res.statusCode).toBe(200);
            expect(res.body.initialiser).toBe(owner);
            expect(res.body.newCommonGood).toBeTruthy();        //  TODO: validate ETH address
            expect(res => res.body.conditionDataId.startsWith(payload.conditionDataId));

            contractAddress = res.body.newCommonGood;
            console.log(`New CommonGood contract address ${contractAddress}`)

            let { totalPledge } = await cgState(contractAddress)
            console.log(`CG \n\t address ${contractAddress}\n\t totalPledge ${totalPledge}`);

            let { pledgeTokenContract, totalSupply, ownerBalance, pledgerBalance } = await tokenState()
            console.log(`Pledge token\n\t address ${pledgeTokenContract}\n\t totalSupply ${totalSupply}\n\t ownerBalance ${ownerBalance}\n\t pledgerBalance ${pledgerBalance}`);

            res = await request(app)
                .post(`${prefix}/${contractAddress}/pledge/deposit`)
                .send({
                    amount: 100,  // TODO
                    pledger: pledger
                });

            expect(res.statusCode).toBe(200);

            ({ totalPledge } = await cgState(contractAddress));
            console.log(`CG \n\t address ${contractAddress}\n\t totalPledge ${totalPledge}`);


            ({ pledgeTokenContract, totalSupply, ownerBalance, pledgerBalance } = await tokenState());
            console.log(`Pledge token\n\t address ${pledgeTokenContract}\n\t totalSupply ${totalSupply}\n\t ownerBalance ${ownerBalance}\n\t pledgerBalance ${pledgerBalance}`);
        } catch (error) {
            console.error(error)
            throw error;
        }
    });
});

