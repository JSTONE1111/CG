import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const CommonGoodSchema = new mongoose.Schema({
	address: String,
	image: String,
	description: String,
	subscribers: [String],
	comments: [{ type: Schema.Types.ObjectId, ref: 'Comment' }],
}, { timestamps: true });

export default mongoose.model('CommonGood', CommonGoodSchema);