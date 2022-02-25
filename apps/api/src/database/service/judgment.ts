import { CGCaseStatus, CGJudgment } from '../../types';
import { Judgment } from '../schema';

export const create = async (newCase: CGJudgment): Promise<CGJudgment> => {
  const judgment = new Judgment({
    judgeAddress: newCase.judgeAddress,
    contractAddress: newCase.contractAddress,
    caseType: newCase.caseType,
    status: CGCaseStatus.OPEN,
  });

  return judgment.save();
};

export const update = async (
  id: string,
  updatedCase: CGJudgment
): Promise<CGJudgment> => {
  return Judgment.findByIdAndUpdate(id, updatedCase, {
    new: true,
    upsert: true,
    useFindAndModify: false,
  }).exec();
};

export const get = async (id: string): Promise<CGJudgment | null> => {
  return Judgment.findById(id).exec();
};

export const getJudgments = async (
  cgAddress: string
): Promise<CGJudgment[]> => {
  return Judgment.find({ contractAddress: cgAddress }).exec();
};
