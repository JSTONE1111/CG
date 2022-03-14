import mongoose from 'mongoose';
import { PledgeData } from '../../types';

const PledgeSchema = new mongoose.Schema<PledgeData>(
  {
    commonGood: [{ type: mongoose.Schema.Types.ObjectId, ref: 'CommonGood' }],
    comment: String,
    amount: String,
    pledger: String,
  },
  { timestamps: true }
);

export default mongoose.model('Pledge', PledgeSchema);
