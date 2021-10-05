import { body, param } from "express-validator";
import moment from "moment";
import { mwVaildator } from "src/middlewares";

export const get = [
  param("address").isEthereumAddress(),
  mwVaildator,
];

export const create = [
  body("judge").isEthereumAddress(), // Should we support other networks?
  // TODO: Should we verify some margins (like more than 2 seconds into the future)?
  body("processDueTime").isISO8601().isAfter(moment().toString())
    .custom((value, { req }) => value > req.body.minPledgeDueTime), // procesDueTime is after minPledgeTime
  body("minPledgeDueTime").isISO8601().isAfter(moment().toString()),
  body("minPledge").isInt({ min: 0 }),
  body("pledgeTokenAmount").isInt({ min: 0 }),
  body("conditionDataId").isString(), // TODO: Should verify IPFS CID?
  mwVaildator,
];

export const pledge = [
  body("amount").isInt({ min: 0 }),
  body("pledger").isEthereumAddress(),
  mwVaildator,
];

export const judgeSuccess = [
  body("winnerAddress").isEthereumAddress(),
  mwVaildator,
];

export const redeem = [
  body("amount").isInt({ min: 0 }),
  mwVaildator,
];
