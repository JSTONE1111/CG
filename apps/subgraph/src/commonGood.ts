import { Address, BigInt, ethereum } from '@graphprotocol/graph-ts';
import { CommonGoodCreated } from '../generated/CommonGoodFactory/CommonGoodFactory';
import { CommonGood as CommonGoodTemplate } from '../generated/templates';
import { CommonGood as CommonGoodContract } from '../generated/templates/CommonGood/CommonGood';
import { PledgeRecord, CommonGoodRecord } from '../generated/schema';
import {
  addPledgeEvent,
  addWithdrawPledgeEvent,
  addNextMilestoneStartedEvent,
  addProjectFailedEvent,
  addProjectSucceededEvent,
  addCommonGoodCreatedEvent,
  addClaimedEvent,
  addMetadataUpdateEvent,
  addAnnouncementEvent,
} from './events';
import { MilestoneHandler } from './milestones';
import {
  idForCommonGood,
  idForCommonGoodRecordFromAnyCommonGoodContractEvent,
  idForEoaRecord,
  idForFactoryRecord,
  idForPledgeRecord,
} from './utils';
import {
  Pledge,
  WithdrawPledge,
  Claimed,
  Announcement,
  ProjectFailedFundraising,
  ProjectSucceededFundraising,
  NextMilestoneStarted,
  MetadataUpdated,
} from '../generated/templates/CommonGood/CommonGood';
import { EOAHandler } from './eoa';
import {
  COMMONGOOD_STATS_FAILED,
  COMMONGOOD_STATS_SUCCEEDED,
  COMMONGOOD_STATUS_ACTIVE,
} from './globals';

/**
 *
 * @param event must be an event that the CommonGood.sol contract generated
 * @returns
 */
export function getRecordForContractEvent(
  event: ethereum.Event
): CommonGoodRecord | null {
  return CommonGoodRecord.load(
    idForCommonGoodRecordFromAnyCommonGoodContractEvent(event)
  )!;
}

/**
 *
 * @param event   id: ID! #address
 */

export function createCommonGood(event: CommonGoodCreated): CommonGoodRecord {
  CommonGoodTemplate.create(event.params.newCommonGood);

  const cgId = idForCommonGood(event);
  const cg = new CommonGoodRecord(cgId);
  cg.contractAddress = event.params.newCommonGood;
  cg.initializerAddress = event.params.initializer;
  cg.metadataCID = event.params.metadata.CID;
  cg.metadataContents = event.params.metadata.contents;
  cg.factory = idForFactoryRecord(event);
  cg.raisedAmount = BigInt.fromI32(0);
  cg.withdrawnAmount = BigInt.fromI32(0);
  cg.balance = BigInt.fromI32(0);
  cg.claimedAmount = BigInt.fromI32(0);
  cg.state = COMMONGOOD_STATUS_ACTIVE;
  cg.pledgerCount = 0;
  cg.withdrawnPledgerCount = 0;
  cg.lastUpdateTime = event.block.timestamp;
  cg.createdAt = event.block.timestamp;

  const cgContract = CommonGoodContract.bind(event.params.newCommonGood);
  cg.adminAddresses = [];
  for (let index = 0; index < cgContract.adminAddresses.length; index++) {
    cg.adminAddresses.push(cgContract.adminAddresses(BigInt.fromI32(index)));
  }
  cg.teamAddress = cgContract.teamAddress();
  cg.currentMilestoneStartDate = cgContract.currentMilestoneStartDate();
  cg.lastMilestoneEndDate = cgContract.lastMilestoneEndDate();

  return cg;
}

export function handleCommonGoodCreated(
  event: CommonGoodCreated,
  cg: CommonGoodRecord
): void {
  addCommonGoodCreatedEvent(event, cg);
  MilestoneHandler.handleCommonGoodCreated(event, cg);
  EOAHandler.handleCreated(event, Address.fromBytes(cg.initializerAddress));
  // TODO: add EOA event for funding a common good
}

export function handlePledge(event: Pledge, cg: CommonGoodRecord): void {
  cg.lastUpdateTime = event.block.timestamp;
  cg.raisedAmount = cg.raisedAmount.plus(event.params.amount);
  cg.balance = cg.balance.plus(event.params.amount);
  /**
   * @discussion Since the Pledge Record is unique for an address/user common good pair, Its ID is created by combining the address/user and the common good address.
   * This makes it easier to grab from memory, but it might make more sense and be faster to grad an already existing pledge form the common good's pledge array instead.
   */
  const pledgeId = idForPledgeRecord(event, event.params.from);
  let pledge = PledgeRecord.load(pledgeId);
  let firstPledgeForThisCommonGood = false;
  if (!pledge) {
    firstPledgeForThisCommonGood = true;
    pledge = new PledgeRecord(pledgeId);
    pledge.balance = BigInt.zero();
    pledge.raised = BigInt.zero();
    pledge.withdrawnAmount = BigInt.zero();
    pledge.withdrawn = false;
    pledge.by = idForEoaRecord(event.params.from);
    pledge.commonGood = cg.id;
    pledge.pledges = 0;
    pledge.withdrawCount = 0;
    // common goods' pledge count is the same as a pledger count;
  }

  if (firstPledgeForThisCommonGood) {
    cg.pledgerCount = cg.pledgerCount + 1;
  }
  pledge.pledges += 1;
  pledge.raised = pledge.raised.plus(event.params.amount);
  pledge.balance = pledge.balance.plus(event.params.amount);
  pledge.withdrawn = false;
  addPledgeEvent(event, cg, pledge);
  EOAHandler.handlePledged(
    event,
    event.params.from,
    firstPledgeForThisCommonGood
  );
  pledge.save();
}

export function handleWithdrawPledge(
  event: WithdrawPledge,
  cg: CommonGoodRecord
): void {
  cg.lastUpdateTime = event.block.timestamp;
  cg.withdrawnAmount = cg.withdrawnAmount.plus(event.params.amount);
  cg.balance = cg.balance.minus(event.params.amount);
  /**
   * @discussion Since the Pledge Record is unique for an address/user common good pair, Its ID is created by combining the address/user and the common good address.
   * This makes it easier to grab from memory, but it might make more sense and be faster to grad an already existing pledge form the common good's pledge array instead.
   */
  const pledgeId = idForPledgeRecord(event, event.params.supporter);
  const pledge = PledgeRecord.load(pledgeId);
  if (pledge) {
    /**
     * @discussion Since we don't want to remove the pledge and it's history, we just going to modify the amount of the pledge to 0
     */
    pledge.balance = BigInt.zero();
    pledge.withdrawn = true;
    pledge.withdrawnAmount = pledge.withdrawnAmount.plus(event.params.amount);
    pledge.withdrawCount += 1;
    cg.withdrawnPledgerCount = cg.withdrawnPledgerCount + 1;
    addWithdrawPledgeEvent(event, cg, pledge);
    EOAHandler.handleWithdrew(event, event.params.supporter);
    pledge.save();
  }
}

export function handleProjectSucceededFundraising(
  event: ProjectSucceededFundraising,
  cg: CommonGoodRecord
): void {
  cg.lastUpdateTime = event.block.timestamp;
  cg.state = COMMONGOOD_STATS_SUCCEEDED;
  addProjectSucceededEvent(event, cg);
}

export function handleProjectFailedFundraising(
  event: ProjectFailedFundraising,
  cg: CommonGoodRecord
): void {
  cg.lastUpdateTime = event.block.timestamp;
  cg.state = COMMONGOOD_STATS_FAILED;
  MilestoneHandler.handleProjectFailedFundraising(event, cg);
  addProjectFailedEvent(event, cg);
}

export function handleNextMilestoneStarted(
  event: NextMilestoneStarted,
  cg: CommonGoodRecord
): void {
  cg.lastUpdateTime = event.block.timestamp;
  addNextMilestoneStartedEvent(event, cg);
  MilestoneHandler.handleNextMilestoneStarted(event, cg);
}

export function handleClaimed(event: Claimed, cg: CommonGoodRecord): void {
  cg.lastUpdateTime = event.block.timestamp;
  cg.balance = cg.balance.minus(event.params.amount);
  cg.claimedAmount = cg.balance.plus(event.params.amount);
  EOAHandler.handleClaimed(event, event.params.by);
  addClaimedEvent(event, cg);
}

export function handleMetadataUpdated(
  event: MetadataUpdated,
  cg: CommonGoodRecord
): void {
  cg.lastUpdateTime = event.block.timestamp;
  cg.metadataCID = event.params.cid;
  cg.metadataContents = event.params.contents;
  EOAHandler.handleMetadataUpdate(event, event.params.by);
  addMetadataUpdateEvent(event, cg);
}

export function handleAnnouncement(
  event: Announcement,
  cg: CommonGoodRecord
): void {
  cg.lastUpdateTime = event.block.timestamp;
  EOAHandler.handleAnnounced(event, event.params.by);
  addAnnouncementEvent(event, cg);
}
