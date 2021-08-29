import { body } from "express-validator";
import { mwVaildator } from "src/middlewares";

export const create = [
  body("judgeAddress").isString(),
  body("processDueTime").isDate(),
  body("minPledgeDueTime").isDate(),
  body("minPledge").isDate(),
  body("tokenSymbol").isString(),
  body("tokenName").isString(),
  body("executerAddress").isDate(),
  body("executerTokenSymbol").isDate(),
  body("executerTokenName").isDate(),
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