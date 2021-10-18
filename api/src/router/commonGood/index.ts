import express from "express";
import * as controller from "./controller";
import * as validators from "./validators";
import { wrap } from "src/middlewares";

const commonGood = express();
export const prefix = "/common-good";

commonGood.get(`${prefix}/:address`, validators.get, controller.get);
commonGood.post(`${prefix}/create`, validators.create, wrap(controller.create));
commonGood.post(`${prefix}/:address/pledge/deposit`, validators.pledge, wrap(controller.pledge));
commonGood.post(`${prefix}/:address/pledge/withdraw`, controller.withdrawPledge);
commonGood.post(`${prefix}/:address/pledge/timeout`, controller.isMinPledgeTimedOut);
commonGood.post(`${prefix}/:address/judege/success`, validators.judgeSuccess, controller.judgeSuccess);
commonGood.post(`${prefix}/:address/timeout`, controller.isProcessTimedOut);

export default commonGood;
