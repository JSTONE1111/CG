import express from "express";
import { validationResult } from "express-validator";

export const mwVaildator = (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): unknown => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  next();
};

export const wrap = (fn) => (req, res, next) =>
  fn(req, res, next).catch((error) => {
    console.error(error.message);
    res.status(500).json({ errors: [error.message] });
    next();
  });
