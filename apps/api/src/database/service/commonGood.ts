import { CGMetadata } from '../../types';
import { CommonGood } from '../schema';

export const create = async (
  address: string,
  cg: CGMetadata
): Promise<CGMetadata> => {
  const commonGood = new CommonGood({
    address: address,
    title: cg.title,
    description: cg.description,
    objectives: cg.objectives,
    projectChannel: cg.projectChannel,
    //mutable
    suggestedPledgeAmounts: cg.suggestedPledgeAmounts,
    subscribers: [], //email
    comments: [],
    initiatorInfo: cg.initiatorInfo,
    executersInfo: [{ address: '', info: '' }], //need timestamps
    judgesInfo: cg.judgesInfo,
  });

  return commonGood.save();
};

export const update = async (
  address: string,
  cg: CGMetadata
): Promise<CGMetadata> => {
  return CommonGood.findOneAndUpdate({ address: address }, cg, {
    new: true,
    upsert: true,
    useFindAndModify: false,
  }).exec();
};

export const get = async (address: string): Promise<CGMetadata | null> => {
  return CommonGood.findOne({ address: address }).lean().exec();
};
