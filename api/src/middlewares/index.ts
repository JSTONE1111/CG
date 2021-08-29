import express from "express";
import { validationResult } from "express-validator";

export const mwVaildator = (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): unknown =>  {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  next();
};
