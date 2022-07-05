import { CommonGoodsStoreModel } from '@commongood/shared/models';

export function getPercentPledge(record: CommonGoodsStoreModel) {
  return record.minPledgeAmount.eq(0)
    ? 100
    : record.balance.mul(100).div(record.minPledgeAmount).toNumber();
}
