import { CommonGoodCreated } from '../generated/CommonGoodFactory/CommonGoodFactory';
import {
  Pledge,
  WithdrawPledge,
  Claimed,
  MetadataUpdated,
  Announcement,
  ProjectFailedFundraising,
  ProjectSucceededFundraising,
  NextMilestoneStarted,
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

// TODO: add milestones, milestone event support.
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

export function handleProjectSucceededFundraising(
  event: ProjectSucceededFundraising
): void {
  const commonGood = CommonGoodHandlers.getRecordForContractEvent(event);
  if (commonGood) {
    // TODO: finish implementation:
    CommonGoodHandlers.handleProjectSucceededFundraising(event, commonGood);
    commonGood.save();
  }
}
// TODO: finish implementation:
export function handleProjectFailedFundraising(
  event: ProjectFailedFundraising
): void {
  const commonGood = CommonGoodHandlers.getRecordForContractEvent(event);
  if (commonGood) {
    // TODO: finish implementation:
    CommonGoodHandlers.handleProjectFailedFundraising(event, commonGood);
    commonGood.save();
  }
}

// TODO: finish implementation:
export function handleNextMilestoneStarted(event: NextMilestoneStarted): void {
  const commonGood = CommonGoodHandlers.getRecordForContractEvent(event);
  if (commonGood) {
    // TODO: finish implementation:
    CommonGoodHandlers.handleNextMilestoneStarted(event, commonGood);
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
