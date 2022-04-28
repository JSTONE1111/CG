import { CommonGoodUpdate } from './../types/CommonGoodTypes';
import { getCommonGoodProcess } from './subgraph/getCommonGoodProcess';
import {
  CommonGoodContract,
  CommonGoodContractState,
  CommonGoodMetadata,
} from '../types';
import { getCommonGoodMetadata } from './getCommonGoodMetadata';

export interface GetCommonGoodVariables {
  contractAddress: string;
}
export const getCommonGood = async ({
  contractAddress,
}: GetCommonGoodVariables): Promise<{
  contractAddress: string;
  contract: CommonGoodContract;
  state: CommonGoodContractState;
  metadata: CommonGoodMetadata;
  updates: CommonGoodUpdate[];
}> => {
  const [{ contract, state, updates }, metadata] = await Promise.all([
    getCommonGoodProcess(contractAddress),
    getCommonGoodMetadata(contractAddress),
  ]);
  return {
    metadata,
    contractAddress,
    contract,
    state,
    updates,
  };
};
