import { CommonGood } from "../schema";

export const create = async (address, cg) => { 
    const commonGood = new CommonGood({
        address: address,
        image: "",
        description: cg.metadata.description,
        title: cg.metadata.title,
        objectives: cg.metadata.objectives,
        //mutable
        subscribers: [], //email
        comments: [],
        executersInfo: [{ address: "", info: "" }], //need timestamps
        judgesInfo: [{ address: cg.judge, info: "" }] //need timestamps
    });

    await commonGood.save();
};
export const update = async (address, cg) => { 
    const updated = await CommonGood.findOneAndUpdate({ address: address }, cg, {
        new: true,
        upsert: true,
        useFindAndModify: false
      }).exec();
    return updated;
 };

export const get = async (address: string) => { 
    const res = await CommonGood.findOne({address: address}).exec();

    return res;
};
