import mongoose from 'mongoose';

import { CGCaseStatus, CGCaseType, CGJudgement } from '../../types';

const judgmentSchema = new mongoose.Schema(
  {
    contractAddress: { type: String, unique: false, sparse: true },
    judgeAddress: String,
    caseType: {
      type: String,
      enum: [CGCaseType.JUDGE_SUCCESS, CGCaseType.ABORT],
      default: CGCaseType.JUDGE_SUCCESS,
    },
    status: {
      type: String,
      enum: [CGCaseStatus.OPEN, CGCaseStatus.ACCEPTED, CGCaseStatus.REJECTED],
      default: CGCaseStatus.OPEN,
    },
    approveTx: String,
    rejectTx: String,
  },
  { timestamps: true }
);

// Duplicate the ID field.
judgmentSchema.virtual('id').get(function () {
  //@ts-ignore
  return this._id.toHexString();
});

// Ensure virtual fields are serialized.
judgmentSchema.set('toJSON', {
  virtuals: true,
});

export default mongoose.model<CGJudgement>('Judgement', judgmentSchema);
