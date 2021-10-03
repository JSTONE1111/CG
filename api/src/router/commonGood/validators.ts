import { body } from "express-validator";
import moment from "moment";
import { mwVaildator } from "src/middlewares";

export const create = [
  body("judge").isString(),             // Should check valid ETH address
  body("processDueTime")
    .isISO8601()
    .isAfter(moment().toString()),      // TODO: verify some margin?
  body("minPledgeDueTime").isISO8601(),
  body("minPledge").isNumeric(),
  body("pledgeTokenAmount").isNumeric(),
  mwVaildator
];

export const judgeSuccess = [
  body("winnerAddress").isString(),
  mwVaildator,
];
                
export const pledge = [
  body("amount").isNumeric(),
  mwVaildator,
];

export const redeem = [
  body("amount").isNumeric(),
  mwVaildator,
];
