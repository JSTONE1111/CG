import { Address, BigInt } from '@graphprotocol/graph-ts';
import {
  Pledge,
  Verdict,
  TimeOutProcess,
  TimeOutMinPledge,
  WithrawPledge,
} from '../generated/templates/CommonGood/CommonGood';
import { CommonGoodProcess, PledgeCG } from '../generated/schema';
import { store } from '@graphprotocol/graph-ts';
import { makePledgeId } from '../../../libs/shared/subgraph-utils/src';

export function handlePledge(event: Pledge): void {
  const cgId = event.address.toHexString();
  const cg = CommonGoodProcess.load(cgId);
  if (cg != null) {
    const newPledgeAmount = cg.totalPledge.plus(event.params.amount);
    cg.totalPledge = newPledgeAmount;
    cg.lastUpdateTime = event.block.timestamp;
    const pledger = event.params.from;
    const pledgeId = makePledgeId(cgId, pledger.toHexString());
    let pledge = PledgeCG.load(pledgeId);
    if (pledge == null) {
      pledge = new PledgeCG(pledgeId);
      pledge.amount = BigInt.zero();
      pledge.pledger = pledger;
      pledge.commonGood = event.address.toHexString();
    }
    pledge.amount = pledge.amount.plus(event.params.amount);
    cg.save();
    pledge.save();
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
  const cgId = event.address.toHexString();
  const pledger = event.params.supporter;
  const pledgeId = makePledgeId(cgId, pledger.toHexString());
  store.remove('PledgeCG', pledgeId);
}
