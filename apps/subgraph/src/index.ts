import { CommonGoodCreated } from '../generated/CommonGoodFactory/CommonGoodFactory';
import {
  Pledge,
  JudgeVerdict,
  WithdrawPledge,
  FundRaisingCompleted,
  Claimed,
  MetadataUpdated,
  Announcement,
  FundRaisingTimedOut,
  JudgeEvaluationTimedOut,
} from '../generated/templates/CommonGood/CommonGood';
import * as CommonGoodHandlers from './commonGood';
import { addCommonGoodToFactory } from './factory';

/**
 * Mapping handlers can't be defined as arrow functions.
 * The subgraph indexer failed as of the time of writing (4/6/22).
 */

/**
 * Handle the creation of a common good.
 */
export function handleCommonGoodCreated(event: CommonGoodCreated): void {
  addCommonGoodToFactory(event);
  const commonGood = CommonGoodHandlers.createCommonGood(event);
  if (commonGood) {
    CommonGoodHandlers.handleCommonGoodCreated(event, commonGood);
    commonGood.save();
  }
}

export function handlePledge(event: Pledge): void {
  const commonGood = CommonGoodHandlers.getRecordForContractEvent(event);
  if (commonGood) {
    CommonGoodHandlers.handlePledge(event, commonGood);
    commonGood.save();
  }
}

export function handleWithdrawPledge(event: WithdrawPledge): void {
  const commonGood = CommonGoodHandlers.getRecordForContractEvent(event);
  if (commonGood) {
    CommonGoodHandlers.handleWithdrawPledge(event, commonGood);
    commonGood.save();
  }
}

export function handleJudgeVerdict(event: JudgeVerdict): void {
  const commonGood = CommonGoodHandlers.getRecordForContractEvent(event);
  if (commonGood) {
    CommonGoodHandlers.handleJudgeVerdict(event, commonGood);
    commonGood.save();
  }
}

export function handleJudgeEvaluationTimedOut(
  event: JudgeEvaluationTimedOut
): void {
  const commonGood = CommonGoodHandlers.getRecordForContractEvent(event);
  if (commonGood) {
    CommonGoodHandlers.handleJudgeEvaluationTimedOut(event, commonGood);
    commonGood.save();
  }
}

export function handleFundRaisingTimedOut(event: FundRaisingTimedOut): void {
  const commonGood = CommonGoodHandlers.getRecordForContractEvent(event);
  if (commonGood) {
    CommonGoodHandlers.handleFundRaisingTimedOut(event, commonGood);
    commonGood.save();
  }
}

export function handleFundRaisingCompleted(event: FundRaisingCompleted): void {
  const commonGood = CommonGoodHandlers.getRecordForContractEvent(event);
  if (commonGood) {
    CommonGoodHandlers.handleFundRaisingCompleted(event, commonGood);
    commonGood.save();
  }
}

export function handleClaimed(event: Claimed): void {
  const commonGood = CommonGoodHandlers.getRecordForContractEvent(event);
  if (commonGood) {
    CommonGoodHandlers.handleClaimed(event, commonGood);
    commonGood.save();
  }
}

export function handleMetadataUpdated(event: MetadataUpdated): void {
  const commonGood = CommonGoodHandlers.getRecordForContractEvent(event);
  if (commonGood) {
    CommonGoodHandlers.handleMetadataUpdated(event, commonGood);
    commonGood.save();
  }
}

export function handleAnnouncement(event: Announcement): void {
  const commonGood = CommonGoodHandlers.getRecordForContractEvent(event);
  if (commonGood) {
    CommonGoodHandlers.handleAnnouncement(event, commonGood);
    commonGood.save();
  }
}
