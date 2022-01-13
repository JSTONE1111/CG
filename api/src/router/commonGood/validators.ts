import { body, param } from "express-validator";
import { mwVaildator } from "../../middlewares";

export const get = [
  param("address").isEthereumAddress(),
  mwVaildator,
];

export const create = [
  body("address").isEthereumAddress(), // Should we support other networks?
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

export const judgeVerify = [
  body("judge").isEthereumAddress(),
  body("message").isString(),
  body("signature").isString(),
  body("bio").isString(),
  body("email").isString().optional(),
  body("personalLink").isString().optional(),
  mwVaildator,
];
