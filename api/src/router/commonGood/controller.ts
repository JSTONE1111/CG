import { Request, Response } from "express";
import moment from "moment";
import { CGCreateRequest, CGCreateResponse } from "src/types";
import { CreateCommonGoodInput } from '../../service/contracts/types';
import { CommonGoodContract } from 'src/service/contracts';


function getContractAdress() {
    return `todo`;
}

function formatCreateCommonGoodInput(data: CGCreateRequest): CreateCommonGoodInput {
    const { processDueTime, minPledgeDueTime } = data;
    return {
        ...data,
        conditionDataId: "0x20160528", // todo
        processDueTime: moment(processDueTime).valueOf(),   // todo: use unix? Should time be seconds or milliseconds?
        minPledgeDueTime: moment(minPledgeDueTime).valueOf(),
    }
};

function formatCreateResponse(data): CGCreateResponse {
    // TODO ??

    return data;
}

export async function create(req: Request, res: Response) {
    let data: CGCreateRequest = <CGCreateRequest>req.body;

    const response = await CommonGoodContract.createCommonGood(formatCreateCommonGoodInput(data));

    res.send(formatCreateResponse(response));
};

export async function pledge(req: Request, res: Response) {
    let amount = req.body.amount;
    const response = await CommonGoodContract.pledge(amount, getContractAdress());

    res.send(response);
};

export function judgeSuccess(req: Request, res: Response): void { console.log('judgeSuccess') };

export function withdrawPledge(req: Request, res: Response): void { console.log('withdrawPledge') };

export function redeem(req: Request, res: Response): void { console.log('redeem') };

export function isProcessTimedOut(req: Request, res: Response): void { console.log('isProcessTimedOut') };

export function isMinPledgeTimedOut(req: Request, res: Response): void { console.log('isMinPledgeTimedOut') };
