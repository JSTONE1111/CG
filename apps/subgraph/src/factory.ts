import { BigInt } from '@graphprotocol/graph-ts';
import { CommonGoodCreated } from '../generated/CommonGoodFactory/CommonGoodFactory';
import { FactoryRecord } from '../generated/schema';
import { createCommonGood } from './commonGood';
import { addCommonGoodCreatedEvent } from './events';

function getCreateFactory(factoryId: string): FactoryRecord {
  let factory = FactoryRecord.load(factoryId);
  if (factory == null) {
    factory = new FactoryRecord(factoryId);
  }
  return factory;
}

export function addCommonGoodToFactory(
  event: CommonGoodCreated
): FactoryRecord {
  const factoryId = event.transaction.from.toHex();
  const factory = getCreateFactory(factoryId);
  const cg = createCommonGood(event, factory);
  factory.count = factory.count.plus(BigInt.fromI32(1));
  addCommonGoodCreatedEvent(event, cg);
  cg.save();
  return factory;
}
