import { PledgeRecord } from './../generated/schema';
import { CommonGood as CommonGoodTemplate } from '../generated/templates';
import { Address, BigInt, ethereum } from '@graphprotocol/graph-ts';
import { CommonGood as CommonGoodContract } from '../generated/templates/CommonGood/CommonGood';
import { CommonGoodCreated } from '../generated/CommonGoodFactory/CommonGoodFactory';
import {
  Pledge,
  Verdict,
  TimeOutProcess,
  TimeOutMinPledge,
  WithrawPledge as WithdrawPledge,
} from '../generated/templates/CommonGood/CommonGood';
import { CommonGoodRecord, FactoryRecord } from '../generated/schema';
import * as PledgeHandlers from './pledge';
import {
  addPledgeEvent,
  addWithdrawPledgeEvent,
  addVerdictEvent,
  addTimeOutProcessEvent,
  addTimeOutMinPledgeEvent,
} from './events';

namespace CommonGoodState {
  export const ACTIVE = 'ACTIVE';
  export const SUCCESS = 'SUCCESS';
  export const FAILED_JUDGE = 'FAILED_JUDGE';
  export const FAILED_TIMEOUT_PROCESS = 'FAILED_TIMEOUT_PROCESS';
  export const FAILED_TIMEOUT_MIN_PLEDGE = 'FAILED_TIMEOUT_MIN_PLEDGE';
}
type CommonGoodState = string;

/**
 * This is simply to enforce the type which isn't enforced by the codegen
 * @param commonGood
 * @param state
 */
function setState(commonGood: CommonGoodRecord, state: CommonGoodState): void {
  commonGood.state = state;
}

/**
 * @param commonGoodId The address of the common good
 * @param pledger The address of the pledger
 */
export function makePledgeId(commonGoodId: string, pledger: string): string {
  return commonGoodId.concat('-').concat(pledger);
}

export function getCommonGood(event: ethereum.Event): CommonGoodRecord | null {
  return CommonGoodRecord.load(event.address.toHexString())!;
}

export function createCommonGood(
  event: CommonGoodCreated,
  factory: FactoryRecord
): CommonGoodRecord {
  CommonGoodTemplate.create(event.params.newCommonGood);

  const cgId = event.params.newCommonGood.toHexString();
  const cg = new CommonGoodRecord(cgId);
  cg.initialiser = event.params.initialiser.toHex();
  cg.CID = event.params.conditionDataId;
  cg.contractAddress = event.params.newCommonGood;
  cg.factory = factory.id;
  cg.totalPledge = BigInt.fromI32(0);
  setState(cg, CommonGoodState.ACTIVE);
  cg.winner = null;
  cg.lastUpdateTime = event.block.timestamp;
  cg.pledgerCount = 0;
  cg.withdrawnPledgerCount = 0;
  cg.createdAt = event.block.timestamp;

  const cgContract = CommonGoodContract.bind(event.params.newCommonGood);
  cg.judgeAddress = cgContract.judge();
  cg.minPledge = cgContract.minPledge();
  cg.minPledgeDueTime = cgContract.minPledgeDueTime();
  cg.processDueTime = cgContract.processDueTime();
  cg.pledgeTokenAddress = cgContract.pledgeToken();

  return cg;
}

export function handlePledge(
  event: Pledge,
  cg: CommonGoodRecord
): PledgeRecord {
  cg.totalPledge = cg.totalPledge.plus(event.params.amount);
  cg.lastUpdateTime = event.block.timestamp;
  const pledge = PledgeHandlers.handlePledge(event, cg);
  if (pledge.pledges === 1) {
    cg.pledgerCount = cg.pledgerCount + 1;
  }
  addPledgeEvent(event, cg, pledge);
  pledge.save();
  return pledge;
}

export function handleWithdrawPledge(
  event: WithdrawPledge,
  cg: CommonGoodRecord
): void {
  cg.totalPledge = cg.totalPledge.minus(event.params.amount);
  cg.lastUpdateTime = event.block.timestamp;
  const pledge = PledgeHandlers.handleWithdraw(event, cg);
  cg.withdrawnPledgerCount = cg.withdrawnPledgerCount + 1;
  addWithdrawPledgeEvent(event, cg, pledge);
  pledge.save();
}

export function handleVerdict(event: Verdict, cg: CommonGoodRecord): void {
  cg.winner = event.params.winner;
  cg.lastUpdateTime = event.block.timestamp;
  setState(
    cg,
    event.params.winner.toString() === Address.zero().toString()
      ? CommonGoodState.FAILED_JUDGE
      : CommonGoodState.SUCCESS
  );
  addVerdictEvent(event, cg);
}

export function handleTimeOutProcess(
  event: TimeOutProcess,
  cg: CommonGoodRecord
): void {
  cg.lastUpdateTime = event.block.timestamp;
  setState(cg, CommonGoodState.FAILED_TIMEOUT_PROCESS);
  addTimeOutProcessEvent(event, cg);
}

export function handleTimeOutMinPledge(
  event: TimeOutMinPledge,
  cg: CommonGoodRecord
): void {
  cg.lastUpdateTime = event.block.timestamp;
  setState(cg, CommonGoodState.FAILED_TIMEOUT_MIN_PLEDGE);
  addTimeOutMinPledgeEvent(event, cg);
}
