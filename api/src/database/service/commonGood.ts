import { CGMetadata } from "../../types";
import { CommonGood } from "../schema";

export const create = async (address: string, cg: CGMetadata) : Promise<CGMetadata> => { 
    const commonGood = new CommonGood({
        address: address,
        image: "",
        description: cg.description,
        title: cg.title,
        objectives: cg.objectives,
        //mutable
        subscribers: [], //email
        comments: [],
        executersInfo: [{ address: "", info: "" }], //need timestamps
        judgesInfo: cg.judgeInfo
    });

    return commonGood.save();
};

export const update = async (address: string, cg: CGMetadata): Promise<CGMetadata> => { 
    return CommonGood.findOneAndUpdate({ address: address }, cg, {
        new: true,
        upsert: true,
        useFindAndModify: false
      }).exec();
 };

export const get = async (address: string) : Promise<CGMetadata> => { 
    return CommonGood.findOne({address: address}).exec();
 };
