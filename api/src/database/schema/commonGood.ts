import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const CommonGoodSchema = new mongoose.Schema({
	//Immutable
	address: { type: String, unique: true, sparse: true },
	image: String,
	title: String,
	description: String,
	objectives: String,
	judgesData: String, /** revisit */
	//mutable
	subscribers: [String], //email
	comments: [{ type: Schema.Types.ObjectId, ref: 'Comment' }],
	executersInfo: [{ address: String, info: String }], //need timestamps
	judgesInfo: [{ address: String, info: String }] //need timestamps
}, { timestamps: true });

export default mongoose.model('CommonGood', CommonGoodSchema);