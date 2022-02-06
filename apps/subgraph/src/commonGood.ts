import { Address } from '@graphprotocol/graph-ts';
import {
  Pledge,
  Verdict,
  TimeOutProcess,
  TimeOutMinPledge,
  WithrawPledge,
} from '../generated/templates/CommonGood/CommonGood';
import { CommonGoodProcess, PledgeCG } from '../generated/schema';

export function handlePledge(event: Pledge): void {
  const cg = CommonGoodProcess.load(event.address.toHexString());
  if (cg != null) {
    const newPledgeAmount = cg.totalPledge.plus(event.params.amount);
    cg.totalPledge = newPledgeAmount;
    cg.lastUpdateTime = event.block.timestamp;

    const newPledgeId = event.transaction.hash.toHexString();
    const newPledge = new PledgeCG(newPledgeId);
    newPledge.amount = event.params.amount;
    newPledge.commonGood = event.address.toHexString();
    newPledge.pledger = event.params.from;

    cg.save();
    newPledge.save();
  }
}

export function handleVerdict(event: Verdict): void {
  const cg = CommonGoodProcess.load(event.address.toHexString());
  if (cg != null) {
    cg.winner = event.params.winner;
    cg.lastUpdateTime = event.block.timestamp;
    if (event.params.winner.toString() == Address.zero().toString()) {
      cg.status = 'FAILED_JUDGE';
    } else {
      cg.status = 'SUCCESS';
    }
    cg.save();
  }
}

export function handleTimeOutProcess(event: TimeOutProcess): void {
  const cg = CommonGoodProcess.load(event.address.toHexString());
  if (cg != null) {
    cg.lastUpdateTime = event.block.timestamp;
    cg.status = 'FAILED_TIMEOUT_PROCESS';
    cg.save();
  }
}

export function handleTimeOutMinPledge(event: TimeOutMinPledge): void {
  const cg = CommonGoodProcess.load(event.address.toHexString());
  if (cg != null) {
    cg.lastUpdateTime = event.block.timestamp;
    cg.status = 'FAILED_TIMEOUT_MIN_PLEDGE';
    cg.save();
  }
}

export function handleWithrawPledge(event: WithrawPledge): void {
  const cg = CommonGoodProcess.load(event.address.toHexString());
  if (cg != null) {
    cg.lastUpdateTime = event.block.timestamp;
    cg.totalPledge = cg.totalPledge.minus(event.params.amount);
    cg.save();
  }
}
