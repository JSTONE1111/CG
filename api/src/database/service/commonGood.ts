import { CommonGood } from "../schema";

export const create = async (cg) => { 
    let newCg = new CommonGood(cg);
    await newCg.save();
};
export const update = async (): Promise<void> => { console.log('fun') };

export const get = async (address: string) => { 
    const res = await CommonGood.findOne({address: address}).exec();

    return res;
};
