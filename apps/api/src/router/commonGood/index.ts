import express from 'express';
import { wrap } from '../../middleware';
import * as controller from './controller';
import * as validators from './validators';

const commonGood = express();
export const prefix = '/common-good';

// Get common good details (both data and metadata)
commonGood.get(`${prefix}/:address`, validators.get, wrap(controller.get));

// Update database with new CG metadata
// TODO: Should implement authorization to prevent database spamming
commonGood.post(`${prefix}/create`, validators.create, wrap(controller.create));

// Deprecated
commonGood.post(
  `${prefix}/:address/pledge/withdraw`,
  controller.withdrawPledge
);
// Deprecated
commonGood.post(
  `${prefix}/:address/pledge/timeout`,
  controller.isMinPledgeTimedOut
);
// Deprecated
commonGood.post(
  `${prefix}/:address/judge/success`,
  validators.judgeSuccess,
  controller.judgeSuccess
);

// Verify judge
commonGood.post(
  `${prefix}/:address/judge/verify`,
  validators.judgeVerify,
  wrap(controller.judgeVerify)
);

// Deprecated
commonGood.post(`${prefix}/:address/timeout`, controller.isProcessTimedOut);

// Judgments
// TODO: Should implement authorization to prevent database spamming / verify only judge is adding a judgement (esp. for POST requests)
// Get all Judgments for a CG process
commonGood.get(
  `${prefix}/:address/judgments`,
  validators.get,
  wrap(controller.getJudgments)
);

// Create a new judgement
commonGood.post(
  `${prefix}/:address/judgments`,
  wrap(controller.createJudgement)
);

// Get a specific judgement's details
commonGood.get(
  `${prefix}/:address/judgments/:id`,
  validators.get,
  wrap(controller.getJudgement)
);

// Update judgement
commonGood.post(
  `${prefix}/:address/judgments/:id`,
  wrap(controller.updateJudgement)
);

export default commonGood;
