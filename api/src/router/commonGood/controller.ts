import { Request, Response } from "express";
import { CommonGoodContract } from "../../service/contracts";
import { CommonGoodData, JudgementData } from "../../database/service";
import { CGCreateRequest, CGGetResponse, CGJudgement } from "../../types";

const getContractAdress = (req: Request) => req?.params?.address;

export const get = async (req: Request, res: Response): Promise<Response> => {
  const address = getContractAdress(req);
  const contractData = await CommonGoodContract.getCommonGood(address);
  if (!contractData) {
    return res.sendStatus(404);
  } else {
    const metadata = await CommonGoodData.get(address);
    const response: CGGetResponse = {
      ...contractData,
      metadata: metadata,
    };
    return res.send(response);
  }
};

export const create = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const cgReq: CGCreateRequest = <CGCreateRequest>req.body;
  const response = await CommonGoodData.create(cgReq.address, cgReq.metadata);

  return res.send(response);
};

export const judgeSuccess = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const winnerAddres = req.body.winnerAddress;
  const response = await CommonGoodContract.judgeSuccess(
    winnerAddres,
    getContractAdress(req)
  );

  return res.send(response);
};

export const withdrawPledge = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const response = await CommonGoodContract.withdrawPledge(
    getContractAdress(req)
  );

  return res.send(response);
};

export const isProcessTimedOut = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const response = await CommonGoodContract.isProcessTimedOut(
    getContractAdress(req)
  );

  return res.send(response);
};

export const isMinPledgeTimedOut = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const response = await CommonGoodContract.isMinPledgeTimedOut(
    getContractAdress(req)
  );

  return res.send(response);
};

export const createJudgement = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const judgement: CGJudgement = <CGJudgement>req.body;
  // TODO: Verify, handle duplicates, etc.
  const newJudgement = await JudgementData.create(judgement);

  return res.send(newJudgement);
};

export const getJudgements = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const address = getContractAdress(req);
  const judgements = await JudgementData.getJudgements(address);

  return res.send(judgements);
};

export const getJudgement = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const id = req?.params?.id;
  const judgement = await JudgementData.get(id);

  return res.send(judgement);
};

export const updateJudgement = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const id = req?.params?.id;
  const judgement: CGJudgement = <CGJudgement>req.body;
  const updated = await JudgementData.update(id, judgement);

  return res.send(updated);
};
