import { BigInt } from '@graphprotocol/graph-ts';
import { CommonGoodCreated } from '../generated/CommonGoodFactory/CommonGoodFactory';
import { FactoryRecord } from '../generated/schema';
import { idForFactoryRecord } from './utils';

function getCreateFactory(factoryId: string): FactoryRecord {
  let factory = FactoryRecord.load(factoryId);
  if (factory == null) {
    factory = new FactoryRecord(factoryId);
    factory.count = BigInt.zero();
  }
  return factory;
}

export function addCommonGoodToFactory(event: CommonGoodCreated): void {
  const factoryId = idForFactoryRecord(event);
  const factory = getCreateFactory(factoryId);
  factory.count = factory.count.plus(BigInt.fromI32(1));
  factory.save();
}
