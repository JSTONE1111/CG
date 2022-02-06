import { BigInt } from '@graphprotocol/graph-ts';
import { CommonGoodCreated } from '../generated/CommonGoodFactory/CommonGoodFactory';
import { CommonGood as CommonGoodTemplate } from '../generated/templates';
import { CommonGood as CommonGoodContract } from '../generated/templates/CommonGood/CommonGood';
import { Factory, CommonGoodProcess } from '../generated/schema';

export function handleCommonGoodCreated(event: CommonGoodCreated): void {
  const factoryId = 'main_factory';
  let factory = Factory.load(factoryId);
  if (factory == null) {
    factory = new Factory(factoryId);
  }

  CommonGoodTemplate.create(event.params.newCommonGood);

  const cgId = event.params.newCommonGood.toHexString();
  const cg = new CommonGoodProcess(cgId);
  cg.initialiser = event.params.initialiser;
  cg.contentId = event.params.conditionDataId;
  cg.contractAddress = event.params.newCommonGood;
  cg.factory = factory.id;
  cg.totalPledge = BigInt.fromI32(0);
  cg.status = 'Active';
  cg.winner = null;
  cg.lastUpdateTime = event.block.timestamp;

  const cgContract = CommonGoodContract.bind(event.params.newCommonGood);
  cg.judge = cgContract.judge();
  cg.minPledge = cgContract.minPledge();
  cg.minPledgeDueTime = cgContract.minPledgeDueTime();
  cg.processDueTime = cgContract.processDueTime();
  cg.pledgeToken = cgContract.pledgeToken();

  const newCount = factory.count.plus(BigInt.fromI32(1));
  factory.count = newCount;
  factory.save();
  cg.save();
}
