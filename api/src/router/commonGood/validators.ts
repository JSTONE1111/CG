import { body } from "express-validator";
import moment from "moment";
import { mwVaildator } from "src/middlewares";

export const create = [
  body("judge").isEthereumAddress(), // Should we support other networks?
  body("processDueTime")             // TODO: Should we verify some margins (like more than 2 seconds into the future)?
    .isISO8601()
    .isAfter(moment().toString())
    .custom((value, { req }) => value > req.body.minPledgeDueTime),
  body("minPledgeDueTime")
    .isISO8601()
    .isAfter(moment().toString()),
  body("minPledge").isInt({ min: 0 }),
  body("pledgeTokenAmount").isInt({ min: 0 }),
  body("conditionDataId").isString(), // TODO: Should verify IPFS CID?
  mwVaildator,
];

export const pledge = [
  body("amount").isInt({ min: 0 }),
  mwVaildator
];

export const judgeSuccess = [
  body("winnerAddress").isEthereumAddress(),
  mwVaildator
];

export const redeem = [
  body("amount").isInt({ min: 0 }),
  mwVaildator
];
