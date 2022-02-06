import { CreateCommonGoodInput } from './types';
// import * as w3 from './web3';

// Deprecated
export const formatCreateCommonGoodInput = (i: CreateCommonGoodInput) => {
  // @ts-ignore
  const { conditionDataId, processDueTime, minPledgeDueTime, minPledge } = i;
  return {
    // conditionDataId: w3.web3.utils.asciiToHex(conditionDataId),
    // processDueTime: w3.web3.utils.toBN(processDueTime),
    // minPledgeDueTime: w3.web3.utils.toBN(minPledgeDueTime),
    // minPledge: w3.web3.utils.toBN(minPledge),
    ...i,
  };
};
