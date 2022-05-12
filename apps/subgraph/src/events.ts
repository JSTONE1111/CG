import { Address, BigInt } from '@graphprotocol/graph-ts';
import {
  Pledge,
  Verdict,
  TimeOutProcess,
  TimeOutMinPledge,
  WithrawPledge as WithdrawPledge,
} from '../generated/templates/CommonGood/CommonGood';
import { CommonGoodCreated } from '../generated/CommonGoodFactory/CommonGoodFactory';
import {
  CommonGoodRecord,
  EventRecord,
  PledgeRecord,
} from '../generated/schema';

namespace EventRecordType {
  export const CREATED = 'CREATED';
  export const PLEDGE = 'PLEDGE';
  export const PLEDGE_WITHDRAWN = 'PLEDGE_WITHDRAWN';
  export const VERDICT_SUCCESS = 'VERDICT_SUCCESS';
  export const VERDICT_FAILURE = 'VERDICT_FAILURE';
  export const TIMEOUT_PROCESS = 'TIMEOUT_PROCESS';
  export const TIMEOUT_MIN_PLEDGE = 'TIMEOUT_MIN_PLEDGE';
}
type EventRecordType = string;

export const addCommonGoodCreatedEvent = (
  event: CommonGoodCreated,
  commonGood: CommonGoodRecord
): EventRecord => {
  const eventId = event.transaction.hash.toHex();
  const eventEnt = createBaseEvent(
    eventId,
    EventRecordType.CREATED,
    commonGood,
    event.transaction.from,
    event.block.timestamp
  );
  eventEnt.save();
  return eventEnt;
};

export const addVerdictEvent = (
  event: Verdict,
  commonGood: CommonGoodRecord
): EventRecord => {
  const eventId = event.transaction.hash.toHex();
  const eventEnt = createBaseEvent(
    eventId,
    event.params.winner.toString() !== Address.zero().toString()
      ? EventRecordType.VERDICT_SUCCESS
      : EventRecordType.VERDICT_FAILURE,
    commonGood,
    event.transaction.from,
    event.block.timestamp
  );
  eventEnt.save();
  return eventEnt;
};

export const addTimeOutProcessEvent = (
  event: TimeOutProcess,
  commonGood: CommonGoodRecord
): EventRecord => {
  const eventId = event.transaction.hash.toHex();
  const eventEnt = createBaseEvent(
    eventId,
    EventRecordType.TIMEOUT_PROCESS,
    commonGood,
    event.transaction.from,
    event.block.timestamp
  );
  eventEnt.save();
  return eventEnt;
};

export const addTimeOutMinPledgeEvent = (
  event: TimeOutMinPledge,
  commonGood: CommonGoodRecord
): EventRecord => {
  const eventId = event.transaction.hash.toHex();
  const eventEnt = createBaseEvent(
    eventId,
    EventRecordType.TIMEOUT_MIN_PLEDGE,
    commonGood,
    event.transaction.from,
    event.block.timestamp
  );
  eventEnt.save();
  return eventEnt;
};

export const addPledgeEvent = (
  event: Pledge,
  commonGood: CommonGoodRecord,
  pledge: PledgeRecord
): EventRecord => {
  const eventId = event.transaction.hash.toHex();
  const eventEnt = createBaseEvent(
    eventId,
    EventRecordType.PLEDGE,
    commonGood,
    event.transaction.from,
    event.block.timestamp
  );
  eventEnt.pledge = pledge.id;
  eventEnt.save();
  return eventEnt;
};

export const addWithdrawPledgeEvent = (
  event: WithdrawPledge,
  commonGood: CommonGoodRecord,
  pledge: PledgeRecord
): EventRecord => {
  const eventId = event.transaction.hash.toHex();
  const eventEnt = createBaseEvent(
    eventId,
    EventRecordType.PLEDGE_WITHDRAWN,
    commonGood,
    event.transaction.from,
    event.block.timestamp
  );
  eventEnt.pledge = pledge.id;
  eventEnt.save();
  return eventEnt;
};

function createBaseEvent(
  id: string,
  type: EventRecordType,
  commonGood: CommonGoodRecord,
  by: Address,
  timestamp: BigInt
): EventRecord {
  const eventEnt = new EventRecord(id);
  // eventEnt.creatorRole = creatorRole;
  eventEnt.by = by.toHexString();
  eventEnt.timestamp = timestamp;
  eventEnt.type = type;
  eventEnt.commonGood = commonGood.id;
  eventEnt.commonGoodState = commonGood.state;
  eventEnt.commonGoodTotalPledged = commonGood.totalPledge;
  return eventEnt;
}
