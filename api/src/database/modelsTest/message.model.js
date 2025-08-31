const mongoose = require("mongoose");
const Schema = mongoose.Schema;




const messageSchema = new Schema({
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



const MessageModel = mongoose.model('message', messageSchema);


module.exports = MessageModel;