const mongoose = require("mongoose");
const Schema = mongoose.Schema;



const conversationSchema = new Schema({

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


const ConversationModel = mongoose.model('conversation', conversationSchema);


module.exports = ConversationModel;