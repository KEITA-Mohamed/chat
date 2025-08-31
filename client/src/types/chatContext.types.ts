import {createMessageInput} from "./message.types.ts";
/*export interface IMessage {
    id: string
    content: string
    senderId: string
    timestamp: Date
    isRead: boolean
}*/

export  interface IMessage {
    id: string            // correspond à MongoDB _id
    conversationId: string
    senderId: string
    text: string       // correspond à "text" dans MongoDB
    readBy: string[]
    attachments: string[] // ou autre type selon ton cas
    timestamp: Date       // correspond à createdAt
    updatedAt: Date
}

export interface IParticipant {
    id: string
    name: string
    avatar: string
    isOnline: boolean
}
export interface IConversation {
    _id: string
    participants: string[]
    lastMessage?: IMessage
    unreadCount: number
    messages: IMessage[]
}

export interface IFloatingChat {
    conversation: IConversation
    isMinimized: boolean
    position: number
}
export interface IChatContextType {
    //conversations: IConversation[]
    floatingChats: IFloatingChat[]
    openFloatingChat: (conversation: IConversation) => void
    closeFloatingChat: (conversationId: string) => void
    toggleMinimizeChat: (conversationId: string) => void
    sendMessage: (data: createMessageInput) => void
    fetchMessage: (conversationId: string) => Promise<IMessage[]>
   // markAsRead: (conversationId: string) => void
}
