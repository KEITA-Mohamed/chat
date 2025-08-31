import mongoose, { Schema, Document, Model, Types} from 'mongoose';

export interface IConversation extends Document {
    type: 'private' | 'group';
    title?: string;
    participants: Types.ObjectId[];
    adminIds?: Types.ObjectId[];
    createdBy: Types.ObjectId;
    lastMessage?: {
        senderId: Types.ObjectId;
        text: string;
        timestamp: Date;
    };
    createdAt?: Date;
    updatedAt?: Date;
}


const conversationSchema = new Schema<IConversation>({

    type: { type: String, enum: ['private', 'group'], required: true },
    title: String,
    participants: [{ type: Schema.Types.ObjectId, ref: 'user' }],
    adminIds: [{ type: Schema.Types.ObjectId, ref: 'user' }],
    createdBy: { type: Schema.Types.ObjectId, ref: 'user', },

    lastMessage: {
        senderId: { type: Schema.Types.ObjectId, ref: 'user' },
        text: String,
        timestamp: Date
    }
}, { timestamps: true });


const ConversationModel: Model<IConversation> = mongoose.model<IConversation>('conversation', conversationSchema);

export default  ConversationModel;