import { body, param } from "express-validator";
import { mwVaildator } from "src/middlewares";

const idInParams = param("id").notEmpty()

export const addComment = [
  idInParams,
  body("text").isString(),
  mwVaildator
];