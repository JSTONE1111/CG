import { Request, Response } from "express";
import { ethers } from "ethers";
import { CommonGoodContract } from "../../service/contracts";
import { CommonGoodData, JudgementData } from "../../database/service";
import { CGCreateRequest, CGGetResponse, CGJudgement } from "../../types";
import { validateCommonGoodJudge } from "../../utils/validateCommonGoodJudge";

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
  const cgReq: CGCreateRequest = req.body as CGCreateRequest;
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

export const judgeVerify = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const {
    judge: judgeAddress,
    message,
    signature,
    bio,
    email,
    personalLink,
  } = req.body;
  const contractAddress = getContractAdress(req);
  const messageComponents = message.split('\n');
  const judgeInMessage = messageComponents.find(m => m.includes('Judge: '))?.split(' ')?.[1];
  const contractInMessage = messageComponents.find(m => m.includes('Commongood: '))?.split(' ')?.[1];
  if (judgeInMessage !== judgeAddress || contractInMessage !== contractAddress) {
    return res.sendStatus(403);
  }

  const signerAddress = ethers.utils.verifyMessage(message, signature);
  if (signerAddress !== judgeAddress) {
    return res.sendStatus(403);
  }

  if (!validateCommonGoodJudge(contractAddress, judgeAddress)) {
    return res.sendStatus(403);
  }

  const metadata = await CommonGoodData.get(contractAddress);
  if (!metadata) {
    return res.sendStatus(400);
  }
  metadata.judgesInfo = metadata.judgesInfo || [];
  const judgeIndex = metadata.judgesInfo.findIndex(
    (judge) => judge.address === judgeAddress
  );
  const judgeExists = judgeIndex > -1;
  const judgeInfo = {
    address: judgeAddress,
    info: bio,
    email,
    personalLink,
    signature,
  };
  if (judgeExists) {
    metadata.judgesInfo[judgeIndex] = judgeInfo;
  } else {
    metadata.judgesInfo.push(judgeInfo);
  }
  await CommonGoodData.update(contractAddress, { ...metadata, judgesInfo: metadata.judgesInfo });
  return res.send();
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
