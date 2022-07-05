import { MetadataUpdated } from './../generated/templates/CommonGood/CommonGood';
import { Address, BigInt, ethereum } from '@graphprotocol/graph-ts';
import { CommonGoodCreated } from '../generated/CommonGoodFactory/CommonGoodFactory';
import { CommonGood as CommonGoodTemplate } from '../generated/templates';
import { CommonGood as CommonGoodContract } from '../generated/templates/CommonGood/CommonGood';
import { PledgeRecord, CommonGoodRecord } from '../generated/schema';
import {
  addPledgeEvent,
  addWithdrawPledgeEvent,
  addFundRaisingTimedOutEvent,
  addJudgeEvaluationTimedOutEvent,
  addJudgeVerdictEvent,
  addCommonGoodCreatedEvent,
  addClaimedEvent,
  addMetadataUpdateEvent,
  addAnnouncementEvent,
} from './events';
import {
  idForCommonGood,
  idForCommonGoodRecordFromAnyCommonGoodContractEvent,
  idForEoaRecord,
  idForFactoryRecord,
  idForPledgeRecord,
  isSuccessFull,
} from './utils';
import {
  FundRaisingTimedOut,
  JudgeEvaluationTimedOut,
  JudgeVerdict,
  Pledge,
  WithdrawPledge,
  Claimed,
  FundRaisingCompleted,
  Announcement,
} from '../generated/templates/CommonGood/CommonGood';
import { EOAHandler } from './eoa';

// THIS NEED TO IDENTICAL TO THE VALUES IN libs/shared/subgraph-utils/src/lib/status.ts:
export const FUND_RAISING = 'FUND_RAISING';
export const FUND_RAISING_TIMED_OUT = 'FUND_RAISING_TIMED_OUT';
export const JUDGE_EVALUATION = 'JUDGE_EVALUATION';
export const JUDGE_EVALUATION_TIMED_OUT = 'JUDGE_EVALUATION_TIMED_OUT';
export const JUDGE_FAILED_PROJECT = 'JUDGE_FAILED_PROJECT';
export const JUDGE_APPROVED = 'JUDGE_APPROVED';
export const FUNDS_CLAIMED = 'FUNDS_CLAIMED';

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
  cg.winner = null;
  cg.metadataCID = event.params.created.CID;
  cg.metadataContents = event.params.created.contents;
  cg.factory = idForFactoryRecord(event);
  cg.raisedAmount = BigInt.fromI32(0);
  cg.withdrawnAmount = BigInt.fromI32(0);
  cg.balance = BigInt.fromI32(0);
  cg.state = FUND_RAISING;
  cg.pledgerCount = 0;
  cg.withdrawnPledgerCount = 0;
  cg.lastUpdateTime = event.block.timestamp;
  cg.createdAt = event.block.timestamp;

  const cgContract = CommonGoodContract.bind(event.params.newCommonGood);
  cg.judge = idForEoaRecord(cgContract.judgeAddress());
  cg.operatorAddress = cgContract.operatorAddress();
  cg.pledgeTokenAddress = cgContract.pledgeToken();
  cg.minPledgeAmount = cgContract.minPledgeAmount();
  cg.fundingDueAt = cgContract.fundingDueAt();
  cg.verdictDueAt = cgContract.verdictDueAt();
  cg.pledgeTokenAddress = cgContract.pledgeToken();

  return cg;
}

export function handleCommonGoodCreated(
  event: CommonGoodCreated,
  commonGood: CommonGoodRecord
): void {
  addCommonGoodCreatedEvent(event, commonGood);
  EOAHandler.handleCreated(
    event,
    Address.fromBytes(commonGood.initializerAddress)
  );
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

export function handleJudgeVerdict(
  event: JudgeVerdict,
  cg: CommonGoodRecord
): void {
  cg.lastUpdateTime = event.block.timestamp;
  cg.winner = event.params.winner;
  cg.state = isSuccessFull(event) ? JUDGE_FAILED_PROJECT : JUDGE_APPROVED;
  addJudgeVerdictEvent(event, cg);
}

export function handleJudgeEvaluationTimedOut(
  event: JudgeEvaluationTimedOut,
  cg: CommonGoodRecord
): void {
  cg.lastUpdateTime = event.block.timestamp;
  cg.state = JUDGE_EVALUATION_TIMED_OUT;
  addJudgeEvaluationTimedOutEvent(event, cg);
}

export function handleFundRaisingTimedOut(
  event: FundRaisingTimedOut,
  cg: CommonGoodRecord
): void {
  cg.lastUpdateTime = event.block.timestamp;
  cg.state = FUND_RAISING_TIMED_OUT;
  addFundRaisingTimedOutEvent(event, cg);
}

export function handleFundRaisingCompleted(
  event: FundRaisingCompleted,
  cg: CommonGoodRecord
): void {
  // this is just for updating the state and the last update time.
  cg.lastUpdateTime = event.block.timestamp;
  cg.state = JUDGE_EVALUATION;
}

export function handleClaimed(event: Claimed, cg: CommonGoodRecord): void {
  cg.lastUpdateTime = event.block.timestamp;
  cg.state = FUNDS_CLAIMED;
  addClaimedEvent(event, cg);
}

export function handleMetadataUpdated(
  event: MetadataUpdated,
  cg: CommonGoodRecord
): void {
  cg.lastUpdateTime = event.block.timestamp;
  cg.state = FUNDS_CLAIMED;
  cg.metadataCID = event.params.cid;
  cg.metadataContents = event.params.contents;
  addMetadataUpdateEvent(event, cg);
}

export function handleAnnouncement(
  event: Announcement,
  cg: CommonGoodRecord
): void {
  cg.lastUpdateTime = event.block.timestamp;
  addAnnouncementEvent(event, cg);
}
