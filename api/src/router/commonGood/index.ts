import express from "express";
import * as controller from "./controller";
import * as validators from "./validators";

const commonGood = express();

const wrap = fn => (req, res, next) => fn(req, res, next).catch(error => {
    res.status(500).json({ errors: [error.message] });
    next();
})

export const prefix = "/commongood";

/** Common Good API */
commonGood.post(`${prefix}/create`, validators.create, wrap(controller.create));

commonGood.get(`${prefix}/:address`, validators.get, wrap(controller.getCG));
commonGood.post(`${prefix}/:address/pledge`, validators.pledge, wrap(controller.pledge));
commonGood.post(`${prefix}/:address/judgeSuccess`, validators.judgeSuccess, controller.judgeSuccess);
commonGood.post(`${prefix}/:address/withdrawPledge`, controller.withdrawPledge);
commonGood.post(`${prefix}/:address/redeem`, validators.redeem, controller.redeem);
commonGood.post(`${prefix}/:address/isProccessTimedOut`, controller.isProcessTimedOut);
commonGood.post(`${prefix}/:address/isMinPledgeTimedOut`, controller.isMinPledgeTimedOut);

export default commonGood;
