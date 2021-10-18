import { Request, Response } from "express";
import moment from "moment";
import { CommonGoodContract } from "../../service/contracts";
import { CreateCommonGoodInput } from "../../service/contracts/types";
import { CGCreateRequest, CGCreateResponse } from "../../types";

const getContractAdress = (req: Request) => req?.params?.address;

export const get = async (req: Request, res: Response): Promise<Response> => {
    const address = getContractAdress(req)
    const contract = await CommonGoodContract.getCommonGood(address);

    res.send(contract);
};

export const create = async (req: Request, res: Response): Promise<Response> => {
    const data: CGCreateRequest = <CGCreateRequest>req.body;
    const response = await CommonGoodContract.createCommonGood(formatCreateCommonGoodInput(data));

    res.send(formatCreateResponse(response));
};

export const pledge = async (req: Request, res: Response) => {
    const amount = req.body.amount;
    const pledger = req.body.pledger;
    const cgAddress = getContractAdress(req);

    let response = await CommonGoodContract.approve(cgAddress, pledger, amount);
    if (response) {
        response = await CommonGoodContract.pledge(amount, cgAddress, pledger);
    }

    res.send(response);
};

export const judgeSuccess = async (req: Request, res: Response): Promise<Response> => {
    const winnerAddres = req.body.winnerAddress;
    const response = await CommonGoodContract.judgeSuccess(winnerAddres, getContractAdress(req));

    res.send(response);
};

export const withdrawPledge = async (req: Request, res: Response): Promise<Response> => {
    const response = await CommonGoodContract.withdrawPledge(getContractAdress(req));

    res.send(response);
};

export const isProcessTimedOut = async (req: Request, res: Response): Promise<Response> => {
    const response = await CommonGoodContract.isProcessTimedOut(getContractAdress(req));

    res.send(response);
};

export const isMinPledgeTimedOut = async (req: Request, res: Response): Promise<Response> => {
    const response = await CommonGoodContract.isMinPledgeTimedOut(getContractAdress(req));

    res.send(response);
};

const formatCreateResponse = (data): CGCreateResponse => {
    return {
        initialiser: data?.events?.CommonGoodCreated?.returnValues?.initialiser,
        newCommonGood: data?.events?.CommonGoodCreated?.returnValues?.newCommonGood,
        conditionDataId: data?.events?.CommonGoodCreated?.returnValues?.conditionDataId,
        pledgeTokenAddress: data?.events?.CommonGoodCreated?.returnValues?.pledgeTokenAddress
    };
}

const formatCreateCommonGoodInput = (data: CGCreateRequest): CreateCommonGoodInput => {
    const { processDueTime, minPledgeDueTime } = data;
    return {
        ...data,
        processDueTime: moment(processDueTime).valueOf(),   // todo: use unix? Should time be seconds or milliseconds?
        minPledgeDueTime: moment(minPledgeDueTime).valueOf(),
    }
};
