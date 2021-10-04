import { Request, Response } from "express";
import moment from "moment";
import { CGCreateRequest, CGCreateResponse } from "src/types";
import { CreateCommonGoodInput } from '../../service/contracts/types';
import { CommonGoodContract } from 'src/service/contracts';


const getContractAdress = () => {
    return `todo`;
}

const formatCreateCommonGoodInput = (data: CGCreateRequest): CreateCommonGoodInput => {
    const { processDueTime, minPledgeDueTime } = data;
    return {
        ...data,
        processDueTime: moment(processDueTime).valueOf(),   // todo: use unix? Should time be seconds or milliseconds?
        minPledgeDueTime: moment(minPledgeDueTime).valueOf(),
    }
};

const formatCreateResponse = (data): CGCreateResponse => {
    // TODO ??

    return data;
}

export const create = async (req: Request, res: Response) => {
    let data: CGCreateRequest = <CGCreateRequest>req.body;

    const response = await CommonGoodContract.createCommonGood(formatCreateCommonGoodInput(data));

    res.send(formatCreateResponse(response));
};

export const pledge = async (req: Request, res: Response) => {
    let amount = req.body.amount;
    const response = await CommonGoodContract.pledge(amount, getContractAdress());

    res.send(response);
};

export const judgeSuccess = async (req: Request, res: Response) => {
    let winnerAddres = req.body.winnerAddress;
    const response = await CommonGoodContract.judgeSuccess(winnerAddres, getContractAdress());

    res.send(response);
};

export const withdrawPledge = async (_req: Request, res: Response) => {
    const response = await CommonGoodContract.withdrawPledge(getContractAdress());

    res.send(response);
};

export const redeem = async (req: Request, res: Response) => {
    console.log('redeem')
};

export const isProcessTimedOut = async (_req: Request, res: Response) => {
    const response = await CommonGoodContract.isProcessTimedOut(getContractAdress());

    res.send(response);
};

export const isMinPledgeTimedOut = async (_req: Request, res: Response) => {
    const response = await CommonGoodContract.isMinPledgeTimedOut(getContractAdress());

    res.send(response);
};
