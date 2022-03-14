import { PledgeData } from '../../types';
import { Pledge } from '../schema';

export const create = async (data: PledgeData): Promise<void> => {
  const pledge = new Pledge(data);
  return pledge.save();
};
