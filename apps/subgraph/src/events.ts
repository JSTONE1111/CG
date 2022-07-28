import {
  PledgeEvent,
  PledgeEventRecord,
  PledgeWithdrawnEvent,
  FundsClaimedEvent,
  MetadataUpdatedEvent,
  AnnouncementEvent,
  EoaEventRecord,
  ProjectSucceededFundraisingEvent,
  ProjectFailedFundraisingEvent,
  NextMilestoneStartedEvent,
} from './../generated/schema';
import { Address, ethereum } from '@graphprotocol/graph-ts';
import {
  Pledge,
  WithdrawPledge,
  Claimed,
  Announcement,
  ProjectSucceededFundraising,
  ProjectFailedFundraising,
  MetadataUpdated,
  NextMilestoneStarted,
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
  idForMilestoneRecord,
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
    record.CID = event.params.metadata.CID;
    record.contents = event.params.metadata.contents;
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

export const addNextMilestoneStartedEvent = (
  event: NextMilestoneStarted,
  commonGood: CommonGoodRecord
): void => {
  const record = new NextMilestoneStartedEvent(idForTx(event));
  if (record) {
    record.txHash = event.transaction.hash;
    record.timestamp = event.block.timestamp;
    record.commonGood = commonGood.id;
    record.current = idForMilestoneRecord(
      commonGood,
      event.params.current.index.toU32()
    );

    addEventContainerToCommonGoodRecord(
      commonGood,
      event,
      record.id,
      CommonGoodEventKey.nextMilestoneEvent
    );
    record.save();
  }
};
export const addProjectFailedEvent = (
  event: ProjectFailedFundraising,
  commonGood: CommonGoodRecord
): void => {
  const record = new ProjectFailedFundraisingEvent(idForTx(event));
  if (record) {
    record.txHash = event.transaction.hash;
    record.timestamp = event.block.timestamp;
    record.commonGood = commonGood.id;
    record.fundsRaised = event.params.totalRaisedAmount;
    record.milestone = idForMilestoneRecord(
      commonGood,
      event.params.currentMilestone.index.toU32()
    );
    record.team = idForEoaRecord(Address.fromBytes(commonGood.teamAddress));

    addEventContainerToCommonGoodRecord(
      commonGood,
      event,
      record.id,
      CommonGoodEventKey.projectFailedEvent
    );
    addEventsContainerToEoaRecord(
      Address.fromBytes(commonGood.teamAddress),
      event,
      record.id,
      CommonGoodEventKey.projectFailedEvent
    );
    record.save();
  }
};

export const addProjectSucceededEvent = (
  event: ProjectSucceededFundraising,
  commonGood: CommonGoodRecord
): void => {
  const record = new ProjectSucceededFundraisingEvent(idForTx(event));
  if (record) {
    record.txHash = event.transaction.hash;
    record.timestamp = event.block.timestamp;
    record.commonGood = commonGood.id;
    record.fundsRaised = event.params.raised;
    record.milestone = idForMilestoneRecord(
      commonGood,
      event.params.milestone.index.toU32()
    );
    record.team = idForEoaRecord(Address.fromBytes(commonGood.teamAddress));

    addEventContainerToCommonGoodRecord(
      commonGood,
      event,
      record.id,
      CommonGoodEventKey.projectSucceededEvent
    );
    addEventsContainerToEoaRecord(
      Address.fromBytes(commonGood.teamAddress),
      event,
      record.id,
      CommonGoodEventKey.projectSucceededEvent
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
    record.by = idForEoaRecord(Address.fromBytes(commonGood.teamAddress));
    record.CID = event.params.cid;
    record.contents = event.params.contents;
    addEventContainerToCommonGoodRecord(
      commonGood,
      event,
      record.id,
      CommonGoodEventKey.metadataUpdatedEvent
    );
    addEventsContainerToEoaRecord(
      Address.fromBytes(commonGood.teamAddress),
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
    record.by = idForEoaRecord(Address.fromBytes(commonGood.teamAddress));
    record.CID = event.params.cid;
    record.message = event.params.message;
    addEventContainerToCommonGoodRecord(
      commonGood,
      event,
      record.id,
      CommonGoodEventKey.announcementEvent
    );
    addEventsContainerToEoaRecord(
      Address.fromBytes(commonGood.teamAddress),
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
 * @param id the id of the event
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
    case CommonGoodEventKey.fundsClaimedEvent: {
      containerRecord.claimed = id;
      break;
    }
    case CommonGoodEventKey.commonGoodCreatedEvent: {
      containerRecord.created = id;
      break;
    }
    case CommonGoodEventKey.projectFailedEvent: {
      containerRecord.teamMissedFundraising = id;
      break;
    }
    case CommonGoodEventKey.projectSucceededEvent: {
      containerRecord.teamSucceededFundraising = id;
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
 * @param id the id of the event (JudgeEvaluationTimedOutEvent, FundRaisingTimedOutEvent, PledgeEvent, PledgeEventRecord, PledgeWithdrawnEvent, FundsClaimedEvent, MetadataUpdatedEvent, AnnouncementEvent, EoaEventRecord)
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
  containerRecord.commonGood = pledge.commonGood;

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
 * @param id the id of the event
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
    case CommonGoodEventKey.projectFailedEvent: {
      containerRecord.failed = id;
      break;
    }
    case CommonGoodEventKey.projectSucceededEvent: {
      containerRecord.succeeded = id;
      break;
    }
    case CommonGoodEventKey.fundsClaimedEvent: {
      containerRecord.claimed = id;
      break;
    }
    case CommonGoodEventKey.nextMilestoneEvent: {
      containerRecord.next = id;
    }
  }
  containerRecord.save();
}
