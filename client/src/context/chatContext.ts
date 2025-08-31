

import {createContext} from "react";
import {IConversation, IChatContextType} from "../types/chatContext.types.ts";
import {createMessageInput} from "../types/message.types.ts";


export const ChatContext = createContext<IChatContextType>({
    //conversations: [],
    floatingChats: [],
    openFloatingChat: (_conversation: IConversation) => {},
    closeFloatingChat: (_conversationId: string) => {},
    toggleMinimizeChat: (_conversationId: string) => {},
    sendMessage: (_data: createMessageInput) => ({
        id: '',
        content: '',
        senderId: '',
        timestamp: new Date(),
        isRead: false,
    }),
    //fetchMessage: (_conversationId: string)=> Promise<IMessage> ,
    fetchMessage: async (_conversationId: string) => []
    //markAsRead: (_conversationId: string) => {},
});





