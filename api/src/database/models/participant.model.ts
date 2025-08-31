import mongoose, { Schema, Document, Model, Types} from 'mongoose';


export interface IParticipant extends Document {
    conversationId: Types.ObjectId;
    userId: Types.ObjectId;
    role: 'admin' | 'member';
    lastSeenMessageId?: Types.ObjectId;
    mutedUntil?: Date;
    joinedAt: Date;
}


const participantSchema = new Schema<IParticipant>({
    conversationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: String, enum: ['admin', 'member'], default: 'member' },
    lastSeenMessageId: { type: mongoose.Schema.Types.ObjectId, ref: 'Message' },
    mutedUntil: Date,
    joinedAt: { type: Date, default: Date.now }
});
participantSchema.index({ conversationId: 1, userId: 1 }, { unique: true });


const ParticipantModel: Model<IParticipant> = mongoose.model<IParticipant>('participant', participantSchema);

export default ParticipantModel;