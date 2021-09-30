import { Request, Response, NextFunction } from "express";
import moment from "moment";
import { CGCreateRequest, CGCreateResponse } from "src/types";
import { CreateCommonGoodInput } from '../../service/contracts/types';
import { CommonGoodContract } from 'src/service/contracts';


function formatCreateCommonGoodInput(data: CGCreateRequest): CreateCommonGoodInput {
    const { processDueTime, minPledgeDueTime } = data;
    return {
        ...data,
        conditionDataId: "0x20160528", // todo
        processDueTime: moment(processDueTime).valueOf(),   // todo: use unix? Should time be seconds or milliseconds?
        minPledgeDueTime: moment(minPledgeDueTime).valueOf(),
    }
};

function formatCreateResponse(data) : CGCreateResponse { 
    // TODO ??
    
    return data;
}

export async function create(req: Request, res: Response, next: NextFunction ) { //} : Promise<CGCreateResponse> {
    let data: CGCreateRequest = <CGCreateRequest>req.body;

    const response = await CommonGoodContract.createCommonGood(formatCreateCommonGoodInput(data));

    res.send(formatCreateResponse(response));
};

export function pledge(req: Request, res: Response): void { res.send('pledge') };

export function judgeSuccess(req: Request, res: Response): void { console.log('judgeSuccess') };

export function withdrawPledge(req: Request, res: Response): void { console.log('withdrawPledge') };

export function redeem(req: Request, res: Response): void { console.log('redeem') };

export function isProcessTimedOut(req: Request, res: Response): void { console.log('isProcessTimedOut') };

export function isMinPledgeTimedOut(req: Request, res: Response): void { console.log('isMinPledgeTimedOut') };
