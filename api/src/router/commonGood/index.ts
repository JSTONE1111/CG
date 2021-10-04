import express from "express";
import * as controller from "./controller";
import * as validators from "./validators";

const commonGoodSingleExecuter = express();

const wrap = fn => (req, res, next) => fn(req, res, next).catch(error => {
    res.status(500).json({ errors: [error.message] });
    next();
})

/** Single Executor Common Good API */
commonGoodSingleExecuter.post("/cg/single/create", validators.create, wrap(controller.create));
commonGoodSingleExecuter.post("/cg/single/pledge", validators.pledge, controller.pledge);
commonGoodSingleExecuter.post("/cg/single/judgeSuccess", validators.judgeSuccess, controller.judgeSuccess);
commonGoodSingleExecuter.post("/cg/single/withdrawPledge", controller.withdrawPledge);
commonGoodSingleExecuter.post("/cg/single/redeem", validators.redeem, controller.redeem);
commonGoodSingleExecuter.post("/cg/single/isProccessTimedOut", controller.isProcessTimedOut);
commonGoodSingleExecuter.post("/cg/single/isMinPledgeTimedOut", controller.isMinPledgeTimedOut);

export default commonGoodSingleExecuter;
