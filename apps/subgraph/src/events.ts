import { MetadataUpdated } from './../generated/templates/CommonGood/CommonGood';
import {
  JudgeEvaluationTimedOutEvent,
  FundRaisingTimedOutEvent,
  PledgeEvent,
  PledgeEventRecord,
  PledgeWithdrawnEvent,
  VerdictEvent,
  FundsClaimedEvent,
  MetadataUpdatedEvent,
  AnnouncementEvent,
  EoaEventRecord,
} from './../generated/schema';
import { Address, ethereum } from '@graphprotocol/graph-ts';
import {
  Pledge,
  WithdrawPledge,
  JudgeVerdict,
  Claimed,
  Announcement,
  FundRaisingTimedOut,
  JudgeEvaluationTimedOut,
} from '../generated/templates/CommonGood/CommonGood';
import { CommonGoodCreated } from '../generated/CommonGoodFactory/CommonGoodFactory';
import {
  CommonGoodCreatedEvent,
  CommonGoodEventRecord,
  CommonGoodRecord,
  PledgeRecord,
} from '../generated/schema';
import { CommonGoodEventKey } from './types';
import {
  idForCommonGoodEventRecord,
  idForCommonGoodPledgeEventRecord,
  idForTx,
  idForEoaEventRecord,
  idForEoaRecord,
  isSuccessFull,
} from './utils';

export const addCommonGoodCreatedEvent = (
  event: CommonGoodCreated,
  commonGood: CommonGoodRecord
): void => {
  const record = new CommonGoodCreatedEvent(idForTx(event));
  if (record) {
    record.txHash = event.transaction.hash;
    record.timestamp = event.block.timestamp;
    record.factory = commonGood.factory;
    record.CID = event.params.created.CID;
    record.contents = event.params.created.contents;
    record.by = idForEoaRecord(event.params.initializer);
    record.commonGood = commonGood.id;
    addEventContainerToCommonGoodRecord(
      commonGood,
      event,
      record.id,
      CommonGoodEventKey.commonGoodCreatedEvent
    );
    addEventsContainerToEoaRecord(
      event.params.initializer,
      event,
      record.id,
      CommonGoodEventKey.commonGoodCreatedEvent
    );
    record.save();
  }
};

export const addPledgeEvent = (
  event: Pledge,
  commonGood: CommonGoodRecord,
  pledge: PledgeRecord
): void => {
  const record = new PledgeEvent(idForTx(event));
  if (record) {
    record.txHash = event.transaction.hash;
    record.timestamp = event.block.timestamp;
    record.commonGood = commonGood.id;
    record.pledge = pledge.id;
    record.comment = event.params.comment;
    record.amount = event.params.amount;
    record.by = idForEoaRecord(event.params.from);

    record.pledgeBalance = pledge.balance;
    record.pledgeRaised = pledge.raised;
    record.pledgeWithdrawnAmount = pledge.withdrawnAmount;
    record.pledgePledges = pledge.pledges;
    record.pledgeWithdrawCount = pledge.withdrawCount;

    record.commonGoodRaised = commonGood.raisedAmount;
    record.commonGoodBalance = commonGood.balance;
    record.commonGoodWithdrawnAmount = commonGood.withdrawnAmount;
    record.commonGoodPledgerCount = commonGood.pledgerCount;
    addEventContainerToCommonGoodRecord(
      commonGood,
      event,
      record.id,
      CommonGoodEventKey.pledgeEvent
    );
    addEventContainerToPledgeRecord(
      pledge,
      event,
      record.id,
      CommonGoodEventKey.pledgeEvent
    );
    addEventsContainerToEoaRecord(
      event.params.from,
      event,
      record.id,
      CommonGoodEventKey.pledgeEvent
    );
    record.save();
  }
};

export const addWithdrawPledgeEvent = (
  event: WithdrawPledge,
  commonGood: CommonGoodRecord,
  pledge: PledgeRecord
): void => {
  const record = new PledgeWithdrawnEvent(idForTx(event));
  if (record) {
    record.txHash = event.transaction.hash;
    record.timestamp = event.block.timestamp;
    record.commonGood = commonGood.id;
    record.pledge = pledge.id;
    record.amountWithdrawn = event.params.amount;
    record.by = idForEoaRecord(event.params.supporter);

    record.pledgeBalance = pledge.balance;
    record.pledgeRaised = pledge.raised;
    record.pledgeWithdrawnAmount = pledge.withdrawnAmount;
    record.pledgePledges = pledge.pledges;
    record.pledgeWithdrawCount = pledge.withdrawCount;

    record.commonGoodRaised = commonGood.raisedAmount;
    record.commonGoodBalance = commonGood.balance;
    record.commonGoodWithdrawnAmount = commonGood.withdrawnAmount;
    record.commonGoodPledgerCount = commonGood.pledgerCount;
    addEventContainerToCommonGoodRecord(
      commonGood,
      event,
      record.id,
      CommonGoodEventKey.pledgeWithdrawnEvent
    );
    addEventContainerToPledgeRecord(
      pledge,
      event,
      record.id,
      CommonGoodEventKey.pledgeWithdrawnEvent
    );
    addEventsContainerToEoaRecord(
      event.params.supporter,
      event,
      record.id,
      CommonGoodEventKey.pledgeWithdrawnEvent
    );
    record.save();
  }
};

export const addFundRaisingTimedOutEvent = (
  event: FundRaisingTimedOut,
  commonGood: CommonGoodRecord
): void => {
  const record = new FundRaisingTimedOutEvent(idForTx(event));
  if (record) {
    record.txHash = event.transaction.hash;
    record.timestamp = event.block.timestamp;
    record.commonGood = commonGood.id;
    record.fundsRaised = commonGood.balance;
    record.operator = idForEoaRecord(
      Address.fromBytes(commonGood.operatorAddress)
    );
    addEventContainerToCommonGoodRecord(
      commonGood,
      event,
      record.id,
      CommonGoodEventKey.fundRaisingTimedOutEvent
    );
    addEventsContainerToEoaRecord(
      Address.fromBytes(commonGood.operatorAddress),
      event,
      record.id,
      CommonGoodEventKey.fundRaisingTimedOutEvent
    );
    record.save();
  }
};

export const addJudgeEvaluationTimedOutEvent = (
  event: JudgeEvaluationTimedOut,
  commonGood: CommonGoodRecord
): void => {
  const record = new JudgeEvaluationTimedOutEvent(idForTx(event));
  if (record) {
    record.txHash = event.transaction.hash;
    record.timestamp = event.block.timestamp;
    record.commonGood = commonGood.id;
    record.judge = commonGood.judge;
    addEventContainerToCommonGoodRecord(
      commonGood,
      event,
      record.id,
      CommonGoodEventKey.judgementTimedOutEvent
    );
    addEventsContainerToEoaRecord(
      Address.fromString(commonGood.judge),
      event,
      record.id,
      CommonGoodEventKey.judgementTimedOutEvent
    );
    record.save();
  }
};

export const addJudgeVerdictEvent = (
  event: JudgeVerdict,
  commonGood: CommonGoodRecord
): void => {
  const record = new VerdictEvent(idForTx(event));
  if (record) {
    record.txHash = event.transaction.hash;
    record.timestamp = event.block.timestamp;
    record.commonGood = commonGood.id;
    record.winner = event.params.winner.toHex();
    record.success = isSuccessFull(event);
    record.comment = event.params.comment;
    record.raised = commonGood.balance;
    record.by = commonGood.judge;
    addEventContainerToCommonGoodRecord(
      commonGood,
      event,
      record.id,
      CommonGoodEventKey.verdictEvent
    );
    addEventsContainerToEoaRecord(
      Address.fromString(commonGood.judge),
      event,
      record.id,
      CommonGoodEventKey.verdictEvent
    );
    record.save();
  }
};

export const addClaimedEvent = (
  event: Claimed,
  commonGood: CommonGoodRecord
): void => {
  const record = new FundsClaimedEvent(idForTx(event));
  if (record) {
    record.txHash = event.transaction.hash;
    record.timestamp = event.block.timestamp;
    record.commonGood = commonGood.id;
    record.by = idForEoaRecord(event.params.by);
    record.amount = event.params.amount;
    addEventContainerToCommonGoodRecord(
      commonGood,
      event,
      record.id,
      CommonGoodEventKey.fundsClaimedEvent
    );
    addEventsContainerToEoaRecord(
      event.params.by,
      event,
      record.id,
      CommonGoodEventKey.fundsClaimedEvent
    );
    record.save();
  }
};

export const addMetadataUpdateEvent = (
  event: MetadataUpdated,
  commonGood: CommonGoodRecord
): void => {
  const record = new MetadataUpdatedEvent(idForTx(event));
  if (record) {
    record.txHash = event.transaction.hash;
    record.timestamp = event.block.timestamp;
    record.commonGood = commonGood.id;
    record.by = idForEoaRecord(Address.fromBytes(commonGood.operatorAddress));
    record.CID = event.params.cid;
    record.contents = event.params.contents;
    addEventContainerToCommonGoodRecord(
      commonGood,
      event,
      record.id,
      CommonGoodEventKey.metadataUpdatedEvent
    );
    addEventsContainerToEoaRecord(
      Address.fromBytes(commonGood.operatorAddress),
      event,
      record.id,
      CommonGoodEventKey.metadataUpdatedEvent
    );
    record.save();
  }
};
export const addAnnouncementEvent = (
  event: Announcement,
  commonGood: CommonGoodRecord
): void => {
  const record = new AnnouncementEvent(idForTx(event));
  if (record) {
    record.txHash = event.transaction.hash;
    record.timestamp = event.block.timestamp;
    record.commonGood = commonGood.id;
    record.by = idForEoaRecord(Address.fromBytes(commonGood.operatorAddress));
    record.CID = event.params.cid;
    record.message = event.params.message;
    addEventContainerToCommonGoodRecord(
      commonGood,
      event,
      record.id,
      CommonGoodEventKey.announcementEvent
    );
    addEventsContainerToEoaRecord(
      Address.fromBytes(commonGood.operatorAddress),
      event,
      record.id,
      CommonGoodEventKey.announcementEvent
    );
    record.save();
  }
};

/**
 * This allows to have the events: [!]! in each EOARecord populated by event 'container'
 * @param address the address of the Ethereum Owned Address
 * @param event the ethereum.Event for transaction details.
 * @param id the id of the event (JudgeEvaluationTimedOutEvent, FundRaisingTimedOutEvent, PledgeEvent, PledgeEventRecord, PledgeWithdrawnEvent, VerdictEvent, FundsClaimedEvent, MetadataUpdatedEvent, AnnouncementEvent, EoaEventRecord)
 * @param key
 * @returns
 */
export function addEventsContainerToEoaRecord(
  address: Address,
  event: ethereum.Event,
  id: string,
  key: CommonGoodEventKey
): void {
  const containerRecord = new EoaEventRecord(
    idForEoaEventRecord(address, event)
  );
  if (!containerRecord) return;
  containerRecord.by = idForEoaRecord(address);
  containerRecord.timestamp = event.block.timestamp;
  containerRecord.txHash = event.transaction.hash;
  switch (key) {
    case CommonGoodEventKey.pledgeEvent: {
      containerRecord.pledged = id;
      break;
    }
    case CommonGoodEventKey.pledgeWithdrawnEvent: {
      containerRecord.withdrew = id;
      break;
    }
    case CommonGoodEventKey.verdictEvent: {
      containerRecord.verdict = id;
      break;
    }
    case CommonGoodEventKey.fundsClaimedEvent: {
      containerRecord.claimed = id;
      break;
    }
    case CommonGoodEventKey.commonGoodCreatedEvent: {
      containerRecord.created = id;
      break;
    }
    case CommonGoodEventKey.judgementTimedOutEvent: {
      containerRecord.judgeMissedVerdict = id;
      break;
    }
    case CommonGoodEventKey.fundRaisingTimedOutEvent: {
      containerRecord.operatorMissedFundraising = id;
      break;
    }
    case CommonGoodEventKey.metadataUpdatedEvent: {
      containerRecord.updated = id;
      break;
    }
    case CommonGoodEventKey.announcementEvent: {
      containerRecord.announced = id;
    }
  }
  containerRecord.save();
}

/**
 * This allows to have the events: [!]! in each PledgeRecord populated by event 'container'
 * @param pledge the PledgeRecord of the Ethereum Owned Address
 * @param event the ethereum.Event for transaction details.
 * @param id the id of the event (JudgeEvaluationTimedOutEvent, FundRaisingTimedOutEvent, PledgeEvent, PledgeEventRecord, PledgeWithdrawnEvent, VerdictEvent, FundsClaimedEvent, MetadataUpdatedEvent, AnnouncementEvent, EoaEventRecord)
 * @param key
 * @returns
 */
export function addEventContainerToPledgeRecord(
  pledge: PledgeRecord,
  event: ethereum.Event,
  id: string,
  key: CommonGoodEventKey
): void {
  const containerRecord = new PledgeEventRecord(
    idForCommonGoodPledgeEventRecord(pledge, event)
  );
  if (!containerRecord) return;
  containerRecord.pledge = pledge.id;
  containerRecord.timestamp = event.block.timestamp;
  containerRecord.txHash = event.transaction.hash;

  switch (key) {
    case CommonGoodEventKey.pledgeEvent: {
      containerRecord.pledged = id;
      break;
    }
    case CommonGoodEventKey.pledgeWithdrawnEvent: {
      containerRecord.withdrew = id;
      break;
    }
  }
  containerRecord.save();
}

/**
 * This allows to have the events: [!]! in each CommonGoodRecord populated by event 'container'
 * @param commonGood
 * @param event
 * @param id the id of the event (JudgeEvaluationTimedOutEvent, FundRaisingTimedOutEvent, PledgeEvent, PledgeEventRecord, PledgeWithdrawnEvent, VerdictEvent, FundsClaimedEvent, MetadataUpdatedEvent, AnnouncementEvent, EoaEventRecord)
 * @param key
 * @returns
 */
export function addEventContainerToCommonGoodRecord(
  commonGood: CommonGoodRecord,
  event: ethereum.Event,
  id: string,
  key: CommonGoodEventKey
): void {
  const containerRecord = new CommonGoodEventRecord(
    idForCommonGoodEventRecord(commonGood, event)
  );
  if (!containerRecord) return;
  containerRecord.commonGood = commonGood.id;
  containerRecord.timestamp = event.block.timestamp;
  containerRecord.txHash = event.transaction.hash;

  switch (key) {
    case CommonGoodEventKey.commonGoodCreatedEvent: {
      containerRecord.created = id;
      break;
    }
    case CommonGoodEventKey.pledgeEvent: {
      containerRecord.pledged = id;
      break;
    }
    case CommonGoodEventKey.pledgeWithdrawnEvent: {
      containerRecord.withdrew = id;
      break;
    }
    case CommonGoodEventKey.metadataUpdatedEvent: {
      containerRecord.metadata = id;
      break;
    }
    case CommonGoodEventKey.announcementEvent: {
      containerRecord.announcement = id;
      break;
    }
    case CommonGoodEventKey.verdictEvent: {
      containerRecord.verdict = id;
      break;
    }
    case CommonGoodEventKey.fundRaisingTimedOutEvent: {
      containerRecord.fundRaisingTimedOut = id;
      break;
    }
    case CommonGoodEventKey.judgementTimedOutEvent: {
      containerRecord.judgementTimedOut = id;
      break;
    }
    case CommonGoodEventKey.fundsClaimedEvent: {
      containerRecord.claimed = id;
      break;
    }
  }
  containerRecord.save();
}
