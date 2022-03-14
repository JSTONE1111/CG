import { Request, Response } from 'express';
import { ethers } from 'ethers';
import { commongoodJudgeSigner } from '@commongood/shared/signer';
import { CommonGoodContract } from '../../service/contracts';
import {
  CommonGoodData,
  JudgmentData,
  PledgeData,
} from '../../database/service';
import {
  CGCreateRequest,
  CGGetResponse,
  CGJudgment,
  PledgeCreateRequest,
} from '../../types';
import { validateCommonGoodJudge } from '../../utils/validateCommonGoodJudge';

const getContractAddress = (req: Request) => req?.params?.address;

// Get common good details (both data and metadata)
export const get = async (req: Request, res: Response): Promise<Response> => {
  const address = getContractAddress(req);
  // On chain data
  const contractData = await CommonGoodContract.getCommonGood(address);
  if (!contractData) {
    return res.sendStatus(404);
  } else {
    // Off chain metadata
    const metadata = await CommonGoodData.get(address);
    const response: CGGetResponse = {
      ...contractData,
      metadata: metadata,
    };
    return res.send(response);
  }
};

// Update database with new CG metadata
// Note: this doesn't deploy the CG contract!
export const create = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const cgReq: CGCreateRequest = req.body as CGCreateRequest;
  const response = await CommonGoodData.create(cgReq.address, cgReq.metadata);

  return res.send(response);
};

export const pledge = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const address = getContractAdress(req);
  const pledgeReq = req.body as PledgeCreateRequest;

  const response = await PledgeData.create({
    commonGood: address,
    amount: pledgeReq.amount,
    comment: pledgeReq.comment,
    pledger: pledgeReq.pledger,
  });

  return res.send(response);
};

// Deprecated
export const judgeSuccess = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const winnerAddress = req.body.winnerAddress;
  const response = await CommonGoodContract.judgeSuccess(
    winnerAddress,
    getContractAddress(req)
  );

  return res.send(response);
};

// Verify judge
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
  const contractAddress = getContractAddress(req);
  const parsedMessage = commongoodJudgeSigner.parseMessage(message);
  if (
    parsedMessage.judge !== judgeAddress ||
    parsedMessage.commongood !== contractAddress
  ) {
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
  await CommonGoodData.update(contractAddress, {
    ...metadata,
    judgesInfo: metadata.judgesInfo,
  });
  return res.send();
};

// Deprecated
export const withdrawPledge = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const response = await CommonGoodContract.withdrawPledge(
    getContractAddress(req)
  );

  return res.send(response);
};

// Deprecated
export const isProcessTimedOut = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const response = await CommonGoodContract.isProcessTimedOut(
    getContractAddress(req)
  );

  return res.send(response);
};

// Deprecated
export const isMinPledgeTimedOut = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const response = await CommonGoodContract.isMinPledgeTimedOut(
    getContractAddress(req)
  );

  return res.send(response);
};

// Create a new judgment
export const createJudgment = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const judgment: CGJudgment = <CGJudgment>req.body;
  // TODO: Verify, handle duplicates, etc.
  const newJudgment = await JudgmentData.create(judgment);

  return res.send(newJudgment);
};

// Get all judgments for a CG process
export const getJudgments = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const address = getContractAddress(req);
  const judgments = await JudgmentData.getJudgments(address);

  return res.send(judgments);
};

// Get a specific judgment's details
export const getJudgment = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const id = req?.params?.id;
  const judgment = await JudgmentData.get(id);

  return res.send(judgment);
};

// Update judgment
export const updateJudgment = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const id = req?.params?.id;
  const judgment: CGJudgment = <CGJudgment>req.body;
  const updated = await JudgmentData.update(id, judgment);

  return res.send(updated);
};
