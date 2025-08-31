import mongoose, { Schema, Document, Model, Types} from 'mongoose';


export interface IAttachment {
    type: 'image' | 'video' | 'file' | 'audio';
    url: string;
}
export interface IMessage extends Document {
    conversationId: Types.ObjectId;
    senderId: Types.ObjectId;
    text: string;
    attachments?: IAttachment[];
    readBy: Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}

const messageSchema = new Schema<IMessage>({
    conversationId: { type: mongoose.Schema.Types.ObjectId, ref: 'conversation', required: true },
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true },
    text: { type: String, default: '' },
    attachments: [
        {
            type: {
                type: String,
                enum: ['image', 'video', 'file', 'audio']
            },
            url: String
        }
    ],
    readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });



const MessageModel: Model<IMessage> = mongoose.model('message', messageSchema);

export default MessageModel;