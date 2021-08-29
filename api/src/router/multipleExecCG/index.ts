import express from "express";
import * as controller from "./controller";
import * as validators from "./validators";

const multipleExecuterCommonGood = express();

/** Multiple Executers Common Good API */
multipleExecuterCommonGood.post("/cg/multiple/create", validators.create, controller.create);
multipleExecuterCommonGood.post("/cg/multiple/pledge", validators.pledge, controller.pledge);
multipleExecuterCommonGood.post("/cg/multiple/judgeSuccess", validators.judgeSuccess, controller.judgeSuccess);
multipleExecuterCommonGood.post("/cg/multiple/withdrawPledge", controller.withdrawPledge);
multipleExecuterCommonGood.post("/cg/multiple/redeem", validators.redeem, controller.redeem);
multipleExecuterCommonGood.post("/cg/multiple/isProcessTimedOut", controller.isProcessTimedOut);
multipleExecuterCommonGood.post("/cg/multiple/isMinPledgeTimedOut", controller.isMinPledgeTimedOut);
multipleExecuterCommonGood.post("/cg/multiple/addExecuter", validators.addExecuter, controller.addExecuter);

export default multipleExecuterCommonGood;
