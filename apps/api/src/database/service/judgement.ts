import { CGCaseStatus, CGJudgement } from "../../types";
import { Judgement } from "../schema";

export const create = async (newCase: CGJudgement) : Promise<CGJudgement> => {
    const judgement = new Judgement({
        judgeAddress: newCase.judgeAddress,
        contractAddress: newCase.contractAddress,
        caseType: newCase.caseType,
        status: CGCaseStatus.OPEN,
    });

    return judgement.save();
};

export const update = async (id: string, updatedCase: CGJudgement): Promise<CGJudgement> => {
    return Judgement.findByIdAndUpdate(id, updatedCase, {
        new: true,
        upsert: true,
        useFindAndModify: false
      }).exec();
 };

export const get = async (id: string) : Promise<CGJudgement | null> => {
    return Judgement.findById(id).exec();
 };


 export const getJudgements = async (cgAddress: string) : Promise<CGJudgement[]> => {
    return Judgement.find({contractAddress: cgAddress}).exec();
 };
