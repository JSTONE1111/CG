import mongoose from 'mongoose';
import { CGJudgement } from 'src/types';

const JudgementSchema = new mongoose.Schema({
    contractAddress: { type: String, unique: false, sparse: true },
    judgeAddress: String,
    caseType: {
        type: String,
        enum : ['judgeSuccess', 'abort'],
        default: 'judgeSuccess'
    },
    status: {
        type: String,
        enum : ['open', 'closed'],
        default: 'open'
    },
    isAccepted: Boolean

}, { timestamps: true });

// Duplicate the ID field.
JudgementSchema.virtual('id').get(function(){
    return this._id.toHexString();
});

// Ensure virtual fields are serialised.
JudgementSchema.set('toJSON', {
    virtuals: true
});

export default mongoose.model<CGJudgement>('Judgement', JudgementSchema);