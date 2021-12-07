import { BigInt, Bytes, Address } from "@graphprotocol/graph-ts"
import { CommonGood, Pledge, Verdict, TimeOutProcess, TimeOutMinPledge, WithrawPledge } from "../generated/templates/CommonGood/CommonGood"
import { CommonGoodProcess, PledgeCG } from "../generated/schema"

export function handlePledge(event: Pledge):void {
  let cg = CommonGoodProcess.load(event.address.toHexString());
  if (cg){
    let newPledgeAmount = cg.totalPledge.plus(event.params.amount);
    cg.totalPledge = newPledgeAmount;
    cg.lastUpdateTime = event.block.timestamp;

    let newPledgeId = event.address + "-" + event.params.from + "-" + event.transaction.hash.toHexString();
    let newPledge = new PledgeCG(newPledgeId);
    newPledge.amount = event.params.amount;
    newPledge.commonGood = event.address.toHexString();
    newPledge.pledger = event.params.from;

    cg.save();
    newPledge.save();
  }
}


export function handleVerdict(event: Verdict):void {
    let cg = CommonGoodProcess.load(event.address.toHexString());
    if (cg){
      cg.winner = event.params.winner;
      cg.lastUpdateTime = event.block.timestamp;
      if (event.params.winner.toString() == Address.zero().toString()){
        cg.status = "FAILED_JUDGE";
      }
      else{
        cg.status = "SUCCESS";
      }
      cg.save();
    }
}


export function handleTimeOutProcess(event: TimeOutProcess):void {
    let cg = CommonGoodProcess.load(event.address.toHexString());
    if (cg){
      cg.lastUpdateTime = event.block.timestamp;
      cg.status = "FAILED_TIMEOUT_PROCESS";
      cg.save();
    }
}


export function handleTimeOutMinPledge(event: TimeOutMinPledge):void {
    let cg = CommonGoodProcess.load(event.address.toHexString());
    if (cg){
      cg.lastUpdateTime = event.block.timestamp;
      cg.status = "FAILED_TIMEOUT_MIN_PLEDGE";
      cg.save();
    }
}


export function handleWithrawPledge(event: WithrawPledge):void {
    let cg = CommonGoodProcess.load(event.address.toHexString());
    if (cg){
      cg.lastUpdateTime = event.block.timestamp;
      cg.totalPledge = cg.totalPledge.minus(event.params.amount);
      cg.save();
    }
}