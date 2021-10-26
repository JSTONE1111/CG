import { CommonGood } from "../schema";

export const create = async (address, cg) => { 
    const commonGood = new CommonGood({
        address: address,
        image: "Image uri",
        description: cg.metadata.description,
        title: cg.metadata.title,
        objectives: cg.metadata.objectives,
        judgesData: "Judges data??", /** revisit */
        //mutable
        subscribers: ["subscriber emails"], //email
        comments: [],
        executersInfo: [{ address: "excutor address", info: "executor info" }], //need timestamps
        judgesInfo: [{ address: cg.judge, info: "Judge info" }] //need timestamps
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
