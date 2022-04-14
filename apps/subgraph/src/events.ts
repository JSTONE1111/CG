import { Address, BigInt, Bytes, ValueKind } from '@graphprotocol/graph-ts';
import {
  Pledge,
  Verdict,
  TimeOutProcess,
  TimeOutMinPledge,
  WithrawPledge as WithdrawPledge,
} from '../generated/templates/CommonGood/CommonGood';
import { CommonGoodCreated } from '../generated/CommonGoodFactory/CommonGoodFactory';
import { CommonGoodProcess, Event, PledgeCG } from '../generated/schema';

namespace EventType {
  export const CREATED = 'CREATED';
  export const PLEDGE = 'PLEDGE';
  export const PLEDGE_WITHDRAWN = 'PLEDGE_WITHDRAWN';
  export const VERDICT_SUCCESS = 'VERDICT_SUCCESS';
  export const VERDICT_FAILURE = 'VERDICT_FAILURE';
  export const TIMEOUT_PROCESS = 'TIMEOUT_PROCESS';
  export const TIMEOUT_MIN_PLEDGE = 'TIMEOUT_MIN_PLEDGE';
}
type EventType = string;

export const addCommonGoodCreatedEvent = (
  event: CommonGoodCreated,
  commonGood: CommonGoodProcess
): Event => {
  const eventId = event.transaction.hash.toHex();
  const eventEnt = createBaseEvent(
    eventId,
    EventType.CREATED,
    commonGood,
    event.transaction.from,
    event.block.timestamp
  );
  eventEnt.save();
  return eventEnt;
};

export const addVerdictEvent = (
  event: Verdict,
  commonGood: CommonGoodProcess
): Event => {
  const eventId = event.transaction.hash.toHex();
  const eventEnt = createBaseEvent(
    eventId,
    event.params.winner.toString() !== Address.zero().toString()
      ? EventType.VERDICT_SUCCESS
      : EventType.VERDICT_FAILURE,
    commonGood,
    event.transaction.from,
    event.block.timestamp
  );
  eventEnt.save();
  return eventEnt;
};

export const addTimeOutProcessEvent = (
  event: TimeOutProcess,
  commonGood: CommonGoodProcess
): Event => {
  const eventId = event.transaction.hash.toHex();
  const eventEnt = createBaseEvent(
    eventId,
    EventType.TIMEOUT_PROCESS,
    commonGood,
    event.transaction.from,
    event.block.timestamp
  );
  eventEnt.save();
  return eventEnt;
};

export const addTimeOutMinPledgeEvent = (
  event: TimeOutMinPledge,
  commonGood: CommonGoodProcess
): Event => {
  const eventId = event.transaction.hash.toHex();
  const eventEnt = createBaseEvent(
    eventId,
    EventType.TIMEOUT_MIN_PLEDGE,
    commonGood,
    event.transaction.from,
    event.block.timestamp
  );
  eventEnt.save();
  return eventEnt;
};

export const addPledgeEvent = (
  event: Pledge,
  commonGood: CommonGoodProcess,
  pledge: PledgeCG
): Event => {
  const eventId = event.transaction.hash.toHex();
  const eventEnt = createBaseEvent(
    eventId,
    EventType.PLEDGE,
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
  commonGood: CommonGoodProcess,
  pledge: PledgeCG
): Event => {
  const eventId = event.transaction.hash.toHex();
  const eventEnt = createBaseEvent(
    eventId,
    EventType.PLEDGE_WITHDRAWN,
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
  type: EventType,
  commonGood: CommonGoodProcess,
  by: Bytes,
  timestamp: BigInt
): Event {
  const eventEnt = new Event(id);
  // eventEnt.creatorRole = creatorRole;
  eventEnt.by = by;
  eventEnt.timestamp = timestamp;
  eventEnt.type = type;
  eventEnt.commonGood = commonGood.id;
  eventEnt.commonGoodState = commonGood.state;
  eventEnt.commonGoodTotalPledged = commonGood.totalPledge;
  const commonGoodPledges = commonGood.get('pledges');
  if (!commonGoodPledges || commonGoodPledges.kind == ValueKind.NULL) {
    eventEnt.commonGoodPledges = BigInt.fromU32(0);
  } else {
    eventEnt.commonGoodPledges = BigInt.fromU32(
      commonGoodPledges.toStringArray().length
    );
  }
  return eventEnt;
}
