import { body } from "express-validator";
import { mwVaildator } from "src/middlewares";

export const create = [
  body("judgeAddress").isString(),
  body("processDueTime").isDate(),
  body("minPledgeDueTime").isDate(),
  body("minPledge").isNumeric(),
  body("tokenSymbol").isString(),
  body("tokenName").isString(),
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

export const addExecuter = [
  body("tokenSymbol").isString(),
  body("tokenName").isString(),
  mwVaildator,
];
