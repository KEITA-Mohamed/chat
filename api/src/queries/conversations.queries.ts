import mongoose from 'mongoose';
import ConversationModel from "../database/models/conversation.model.js";

export const findConversation =  (userId1: string, userId2: string) => {

    return ConversationModel.findOne({

        type: 'private',
        participants: {
            $all: [
                new mongoose.Types.ObjectId(userId1),
                new mongoose.Types.ObjectId(userId2),
            ],
            $size: 2
        }
    })
};

export async function findOrCreateConversation(userId1: string, userId2: string) {
    // Rechercher une conversation privée avec ces deux participants
    const existing = await ConversationModel.findOne({
        type: 'private',
        participants: { $all: [userId1, userId2], $size: 2 },
    });

    if (existing) return existing;

    // Sinon, la créer
    const newConversation = new ConversationModel({
        type: 'private',
        participants: [userId1, userId2],
        createdBy: userId1,
    });

    return newConversation.save();
}
