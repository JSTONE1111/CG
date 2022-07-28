import { ContractTransaction } from 'ethers';
import {
  CommonGoodCreatedEvent,
  PledgeEvent,
} from '@commongood/shared/typechain';

export const extractCreationEvent = async (
  tx: ContractTransaction
): Promise<CommonGoodCreatedEvent | undefined> => {
  const receipt = await tx.wait();
  return receipt.events?.find(
    (e) => e.event === 'CommonGoodCreated'
  ) as CommonGoodCreatedEvent;
};

export const extractPledgeEvent = async (
  tx: ContractTransaction
): Promise<PledgeEvent | undefined> => {
  const receipt = await tx.wait();
  return receipt.events?.find((e) => e.event === 'Pledge') as PledgeEvent;
};
