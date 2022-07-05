import { CommonGoodCreated } from './../generated/CommonGoodFactory/CommonGoodFactory';
import { Address } from '@graphprotocol/graph-ts';
import { JudgeVerdict } from './../generated/templates/CommonGood/CommonGood';
import { CommonGoodRecord, PledgeRecord } from '../generated/schema';
import { ethereum } from '@graphprotocol/graph-ts';

export function idForCommonGoodEventRecord(
  commonGood: CommonGoodRecord,
  event: ethereum.Event
): string {
  return `${commonGood.id}-${event.transaction.hash
    .toHex()
    .toLowerCase()}-${event.transactionLogIndex.toString()}`;
}

export function idForCommonGoodPledgeEventRecord(
  pledge: PledgeRecord,
  event: ethereum.Event
): string {
  return `${pledge.id}-${event.transaction.hash
    .toHex()
    .toLowerCase()}-${event.transactionLogIndex.toString()}`;
}

export function idForEoaEventRecord(
  address: Address,
  event: ethereum.Event
): string {
  return `${idForEoaRecord(address)}-${event.transaction.hash
    .toHex()
    .toLowerCase()}-${event.transactionLogIndex.toString()}`;
}

export function idForCommonGood(event: CommonGoodCreated): string {
  return event.params.newCommonGood.toHex().toLowerCase();
}

export function idForFactoryRecord(event: CommonGoodCreated): string {
  return event.transaction.from.toHex().toLowerCase();
}

export function idForCommonGoodRecordFromAnyCommonGoodContractEvent(
  event: ethereum.Event
): string {
  return event.address.toHex().toLowerCase();
}

export function idForTx(event: ethereum.Event): string {
  return `${event.address.toHex().toLowerCase()}`
    .concat('-')
    .concat(event.transaction.hash.toHexString())
    .concat('-')
    .concat(event.logIndex.toString());
}

export function isSuccessFull(verdictEvent: JudgeVerdict): boolean {
  return verdictEvent.params.winner.toString() === Address.zero().toString();
}

export function idForPledgeRecord(
  event: ethereum.Event,
  pledgerAddress: Address
): string {
  return idForCommonGoodRecordFromAnyCommonGoodContractEvent(event)
    .concat('-')
    .concat(pledgerAddress.toHex().toLowerCase());
}

export function idForEoaRecord(address: Address): string {
  return address.toHex().toLowerCase();
}
