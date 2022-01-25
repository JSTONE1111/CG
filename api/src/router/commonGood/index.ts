import express from "express";
import { wrap } from "../../middlewares";
import * as controller from "./controller";
import * as validators from "./validators";

const commonGood = express();
export const prefix = "/common-good";

commonGood.get(`${prefix}/:address`, validators.get, wrap(controller.get));
commonGood.post(`${prefix}/create`, validators.create, wrap(controller.create));
commonGood.post(
  `${prefix}/:address/pledge/withdraw`,
  controller.withdrawPledge
);
commonGood.post(
  `${prefix}/:address/pledge/timeout`,
  controller.isMinPledgeTimedOut
);
commonGood.post(
  `${prefix}/:address/judge/success`,
  validators.judgeSuccess,
  controller.judgeSuccess
);
commonGood.post(
  `${prefix}/:address/judge/verify`,
  validators.judgeVerify,
  wrap(controller.judgeVerify)
);
commonGood.post(`${prefix}/:address/timeout`, controller.isProcessTimedOut);

// Judgements
commonGood.get(
  `${prefix}/:address/judgements`,
  validators.get,
  wrap(controller.getJudgements)
);
commonGood.post(
  `${prefix}/:address/judgements`,
  wrap(controller.createJudgement)
);
commonGood.get(
  `${prefix}/:address/judgements/:id`,
  validators.get,
  wrap(controller.getJudgement)
);
commonGood.post(
  `${prefix}/:address/judgements/:id`,
  wrap(controller.updateJudgement)
);

export default commonGood;
