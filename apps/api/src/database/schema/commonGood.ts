import mongoose from 'mongoose';
import { CGMetadata } from '../../types';

const Schema = mongoose.Schema;

const CommonGoodSchema = new mongoose.Schema<CGMetadata>(
  {
    // Index
    address: { type: String, unique: true, sparse: true },
    // Metadata
    title: String,
    description: String,
    objectives: String,
    projectChannel: String,
    suggestedPledgeAmounts: [String],
    //mutable
    initiatorInfo: String,
    subscribers: [String], //email
    comments: [{ type: Schema.Types.ObjectId, ref: 'Comment' }],
    executersInfo: [{ address: String, info: String }], //need timestamps
    judgesInfo: [
      {
        address: String,
        info: String,
        email: String,
        personalLink: String,
        signature: String,
      },
    ], //need timestamps
  },
  {
    // Strength 1 means primpary index comparison (case insensitive) see https://docs.mongodb.com/manual/reference/collation/#std-label-collation-document-fields
    collation: { locale: 'en', strength: 1 },
    timestamps: true,
  }
);

export default mongoose.model<CGMetadata>('CommonGood', CommonGoodSchema);
