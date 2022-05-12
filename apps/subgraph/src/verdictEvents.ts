import { Address } from '@graphprotocol/graph-ts';
import { Verdict } from '../generated/templates/CommonGood/CommonGood';
import { CommonGoodRecord, VerdictEventRecord } from '../generated/schema';

namespace VerdictEventRecordType {
  export const VERDICT_FAILURE = 'VERDICT_FAILURE';
  export const VERDICT_SUCCESS = 'VERDICT_SUCCESS';
}
type VerdictEventRecordType = string;

export const addVerdictEvent = (
  event: Verdict,
  commonGood: CommonGoodRecord
): VerdictEventRecord => {
  const eventId = event.transaction.hash.toHex();
  const eventEnt = new VerdictEventRecord(eventId);
  // eventEnt.creatorRole = creatorRole;
  eventEnt.by = event.transaction.from.toHexString();
  eventEnt.timestamp = event.block.timestamp;
  eventEnt.type =
    event.params.winner.toString() !== Address.zero().toString()
      ? VerdictEventRecordType.VERDICT_SUCCESS
      : VerdictEventRecordType.VERDICT_FAILURE;
  eventEnt.commonGood = commonGood.id;
  eventEnt.save();
  return eventEnt;
};
