import { Request, Response } from "express";
import moment from "moment";
import { CGCreateRequest, CGCreateResponse, CGGetResponse } from "src/types";
import { CreateCommonGoodInput } from "../../service/contracts/types";
import { CommonGoodContract } from "src/service/contracts";
import * as web3Service from "src/service/contracts/web3";

const getContractAdress = (req) => req.params.address;

export const getCG = async (req: Request, res: Response) => {
    let contract = await web3Service.getCommonGoodContractData(getContractAdress(req));
    let response: CGGetResponse = {
        status: contract.status,
        judge: contract.judge,
        processDueTime: moment(contract.processDueTime).unix(),
        minPledge: contract.minPledge,
        minPledgeDueTime: moment(contract.minPledgeDueTime).unix(),
        totalPledge: contract.totalPledge,

        // Off-chain
        metadata: {
            title: "TODO", //string
            initiator: "TODO", //address
            createdAt: "TODO", // Date
        }
    }

    res.send(response);
};

const formatCreateCommonGoodInput = (data: CGCreateRequest): CreateCommonGoodInput => {
    const { processDueTime, minPledgeDueTime } = data;
    return {
        ...data,
        processDueTime: moment(processDueTime).valueOf(),   // todo: use unix? Should time be seconds or milliseconds?
        minPledgeDueTime: moment(minPledgeDueTime).valueOf(),
    }
};

const formatCreateResponse = (data): CGCreateResponse => {
    return {
        initialiser: data.events.CommonGoodCreated.returnValues.initialiser,
        newCommonGood: data.events.CommonGoodCreated.returnValues.newCommonGood,
        conditionDataId: data.events.CommonGoodCreated.returnValues.conditionDataId,
        pledgeTokenAddress: data.events.CommonGoodCreated.returnValues.pledgeTokenAddress
    };
}

export const create = async (req: Request, res: Response) => {
    let data: CGCreateRequest = <CGCreateRequest>req.body;

    const response = await CommonGoodContract.createCommonGood(formatCreateCommonGoodInput(data));

    res.send(formatCreateResponse(response));
};

export const pledge = async (req: Request, res: Response) => {
    let amount = req.body.amount;
    let pledger = req.body.pledger;

    const response = await CommonGoodContract.pledge(amount, getContractAdress(req), pledger);

    res.send(response);
};

export const judgeSuccess = async (req: Request, res: Response) => {
    let winnerAddres = req.body.winnerAddress;
    const response = await CommonGoodContract.judgeSuccess(winnerAddres, getContractAdress(req));

    res.send(response);
};

export const withdrawPledge = async (req: Request, res: Response) => {
    const response = await CommonGoodContract.withdrawPledge(getContractAdress(req));

    res.send(response);
};

export const redeem = async (req: Request, res: Response) => {
    console.log("redeem")
};

export const isProcessTimedOut = async (req: Request, res: Response) => {
    const response = await CommonGoodContract.isProcessTimedOut(getContractAdress(req));

    res.send(response);
};

export const isMinPledgeTimedOut = async (req: Request, res: Response) => {
    const response = await CommonGoodContract.isMinPledgeTimedOut(getContractAdress(req));

    res.send(response);
};
