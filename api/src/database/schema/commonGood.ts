import mongoose from "mongoose";
import { CGMetadata } from "../../types";

const Schema = mongoose.Schema;

const CommonGoodSchema = new mongoose.Schema<CGMetadata>({
	// Index
	address: { type: String, unique: true, sparse: true },
	// Metadata
	title: String,
	description: String,
	objectives: String,

	 /* revisit */
	image: String,
	judgesData: String,
	//mutable
	subscribers: [String], //email
	comments: [{ type: Schema.Types.ObjectId, ref: 'Comment' }],
	executersInfo: [{ address: String, info: String }], //need timestamps
	judgesInfo: [{ address: String, info: String }] //need timestamps
}, { timestamps: true });

export default mongoose.model<CGMetadata>('CommonGood', CommonGoodSchema);