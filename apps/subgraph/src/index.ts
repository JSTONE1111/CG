import { CommonGoodCreated } from '../generated/CommonGoodFactory/CommonGoodFactory';
import { PledgeRecord } from '../generated/schema';
import {
  Pledge,
  Verdict,
  TimeOutProcess,
  TimeOutMinPledge,
  WithrawPledge as WithdrawPledge,
} from '../generated/templates/CommonGood/CommonGood';
import * as CommonGoodHandlers from './commonGood';
import { EOAHandler } from './eoa';
import { addCommonGoodToFactory } from './factory';
import { makePledgeId } from './pledge';
import { addVerdictEvent } from './verdictEvents';

/**
 * Mapping handlers can't be defined as arrow functions.
 * The subgraph indexer failed as of the time of writing (4/6/22).
 */

/**
 * Handle the creation of a common good.
 */
export function handleCommonGoodCreated(event: CommonGoodCreated): void {
  const factory = addCommonGoodToFactory(event);
  factory.save();
  EOAHandler.handleCommonGoodCreatedByInitialiser(event);
}

export function handlePledge(event: Pledge): void {
  const commonGood = CommonGoodHandlers.getCommonGood(event);
  if (commonGood !== null) {
    const pledger = event.params.from.toHexString();
    const pledgeId = makePledgeId(commonGood.id, pledger);
    const previousPledge = PledgeRecord.load(pledgeId);
    CommonGoodHandlers.handlePledge(event, commonGood);
    commonGood.save();
    EOAHandler.handlePledged(event, previousPledge);
  }
}

export function handleWithdrawPledge(event: WithdrawPledge): void {
  const commonGood = CommonGoodHandlers.getCommonGood(event);
  if (commonGood !== null) {
    CommonGoodHandlers.handleWithdrawPledge(event, commonGood);
    commonGood.save();
  }
  EOAHandler.handleWithdraw(event);
}

export function handleVerdict(event: Verdict): void {
  const commonGood = CommonGoodHandlers.getCommonGood(event);
  if (commonGood !== null) {
    CommonGoodHandlers.handleVerdict(event, commonGood);
    addVerdictEvent(event, commonGood);
    commonGood.save();
  }
  EOAHandler.handleVerdict(event);
}

export function handleTimeOutProcess(event: TimeOutProcess): void {
  const commonGood = CommonGoodHandlers.getCommonGood(event);
  if (commonGood !== null) {
    CommonGoodHandlers.handleTimeOutProcess(event, commonGood);
    commonGood.save();
  }
}

export function handleTimeOutMinPledge(event: TimeOutMinPledge): void {
  const commonGood = CommonGoodHandlers.getCommonGood(event);
  if (commonGood !== null) {
    CommonGoodHandlers.handleTimeOutMinPledge(event, commonGood);
    commonGood.save();
  }
}
