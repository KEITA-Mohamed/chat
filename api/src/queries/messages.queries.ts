
import MessageModel from "../database/models/message.model.js";

interface IMessagesMin {
    conversationId: string;
    senderId: string;
    text: string;
}

export const createMessage = (body: IMessagesMin)=>{

    const message = new MessageModel({
        conversationId: body.conversationId,
        senderId: body.senderId,
        text: body.text,
    })

    return message.save();

}
export const findMessageConv = (conversationId: string) => {

    return MessageModel.find({conversationId}).sort({createdAt: 1});

}