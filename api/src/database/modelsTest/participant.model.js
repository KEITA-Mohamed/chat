const mongoose = require("mongoose");
const Schema = mongoose.Schema;



const participantSchema = new Schema({
    conversationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: String, enum: ['admin', 'member'], default: 'member' },
    lastSeenMessageId: { type: mongoose.Schema.Types.ObjectId, ref: 'Message' },
    mutedUntil: Date,
    joinedAt: { type: Date, default: Date.now }
});
participantSchema.index({ conversationId: 1, userId: 1 }, { unique: true });


const ParticipantModel = mongoose.model('participant', participantSchema);


module.exports = ParticipantModel;