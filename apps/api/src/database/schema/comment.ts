import mongoose from 'mongoose';

const CommentSchema = new mongoose.Schema(
  {
    text: String,
    ownerAddress: String,
  },
  { timestamps: true }
);

export default mongoose.model('Comment', CommentSchema);
