import { Request, Response } from "express";

export function create(req: Request, res: Response): void { res.send('create') };

export function pledge(req: Request, res: Response): void { res.send('pledge') };

export function judgeSuccess(req: Request, res: Response): void { console.log('judgeSuccess') };

export function withdrawPledge(req: Request, res: Response): void { console.log('withdrawPledge') };

export function redeem(req: Request, res: Response): void { console.log('redeem') };

export function isProcessTimedOut(req: Request, res: Response): void { console.log('isProcessTimedOut') };

export function isMinPledgeTimedOut(req: Request, res: Response): void { console.log('isMinPledgeTimedOut') };
