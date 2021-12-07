import { BigInt } from "@graphprotocol/graph-ts"
import {
  CommonGoodFactory,
  CommonGoodCreated
} from "../generated/CommonGoodFactory/CommonGoodFactory"
import { CommonGood } from "../generated/templates/CommonGood/CommonGood"
import { Factory, CommonGoodProcess } from "../generated/schema"

export function handleCommonWillCreated(event: CommonGoodCreated):void {
  let factoryId = "main_factory";
  let factory = Factory.load(factoryId);
  if (factory == null){
    factory = new Factory(factoryId);
  }

  let cgId = event.params.newCommonGood.toHexString();
  let cg = new CommonGoodProcess(cgId);
  cg.initialiser = event.params.initialiser;
  cg.contentId = event.params.conditionDataId;
  cg.contractAddress = event.params.newCommonGood;
  cg.factory = factory.id;
  cg.totalPledge = BigInt.fromI32(0);
  cg.pledges = null;
  cg.status = "Active";
  cg.winner = null;
  cg.lastUpdateTime = event.block.timestamp;

  let cgContract = CommonGood.bind(event.params.newCommonGood);
  cg.judge = cgContract.judge();
  cg.minPledge = cgContract.minPledge();
  cg.minPledgeDueTime = cgContract.minPledgeDueTime();
  cg.processDueTime = cgContract.processDueTime();
  cg.pledgeToken = cgContract.pledgeToken();
  
  let newCount = factory.count.plus(BigInt.fromI32(1));
  factory.count = newCount;
  factory.save();
  cg.save();
}


