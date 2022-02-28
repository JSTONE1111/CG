import { body, param } from 'express-validator';
import { mwValidator } from '../../middleware';

export const get = [param('address').isEthereumAddress(), mwValidator];

export const create = [
  body('address').isEthereumAddress(), // Should we support other networks?
  mwValidator,
];

export const pledge = [
  body('amount').isInt({ min: 0 }),
  body('pledger').isEthereumAddress(),
  mwValidator,
];

export const judgeSuccess = [
  body('winnerAddress').isEthereumAddress(),
  mwValidator,
];

export const judgeVerify = [
  body('judge').isEthereumAddress(),
  body('message').isString(),
  body('signature').isString(),
  body('bio').isString(),
  body('email').isString().optional(),
  body('personalLink').isString().optional(),
  mwValidator,
];
