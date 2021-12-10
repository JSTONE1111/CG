import { Request, Response } from "express";
import moment from "moment";
import { CommonGoodContract } from "../../service/contracts";
import { CreateCommonGoodInput } from "../../service/contracts/types";
import { CommonGoodData, JudgementData } from "../../database/service";
import { CGCreateRequest, CGCreateResponse, CGGetResponse, CGJudgement } from "../../types";

const getContractAdress = (req: Request) => req?.params?.address;

export const get = async (req: Request, res: Response): Promise<Response> => {
    const address = getContractAdress(req)
    const contractData = await CommonGoodContract.getCommonGood(address);
    const metadata = await CommonGoodData.get(address);
    
    const response: CGGetResponse = {
        ...contractData,
        metadata: metadata
    }
    res.send(response);
};


export const create = async (req: Request, res: Response): Promise<Response> => {
    const cgReq: CGCreateRequest = <CGCreateRequest>req.body;
    const response = await CommonGoodContract.createCommonGood(formatCreateCommonGoodInput(cgReq));
    const createResponse = formatCreateResponse(response);
    const address = createResponse.newCommonGood;

    await CommonGoodData.create(address, cgReq.metadata);
    res.send(createResponse);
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


export const createJudgement = async (req: Request, res: Response): Promise<Response> => {
    const judgement: CGJudgement = <CGJudgement>req.body;
    // TODO: Verify, handle duplicates, etc.
    const newJudgement = await JudgementData.create(judgement); 

    res.send(newJudgement);
};

export const getJudgements = async (req: Request, res: Response): Promise<Response> => {
    const address = getContractAdress(req)
    const judgements = await JudgementData.getJudgements(address);

    res.send(judgements);
};

export const getJudgement = async (req: Request, res: Response): Promise<Response> => {
    const id = req?.params?.id;
    const judgement = await JudgementData.get(id);

    res.send(judgement);
};

export const updateJudgement = async (req: Request, res: Response): Promise<Response> => {
    const id = req?.params?.id;
    const judgement: CGJudgement = <CGJudgement>req.body;
    const updated = await JudgementData.update(id, judgement);

    res.send(updated);
};
