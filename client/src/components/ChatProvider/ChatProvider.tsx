/*import { useState, ReactNode} from "react";

import {ChatContext} from "../../context/chatContext.ts";
import {IConversation, IFloatingChat, IMessage} from "../../types/chatContext.types.ts";
import {postMessage, fetchMessages} from "../../apis/messages.ts";
import {createMessageInput} from "../../types/message.types.ts";


function ChatProvider({ children }: { children: ReactNode }) {

    const [floatingChats, setFloatingChats] = useState<IFloatingChat[]>([])

    const openFloatingChat = (conversation: IConversation) => {
        setFloatingChats((prev) =>{
            const existsIndex = prev.findIndex(chats => chats.conversation._id === conversation._id);


           if (existsIndex !== -1) {

               const update = [...prev];
               update[existsIndex] = {...update[existsIndex], isMinimized: false};

               console.log(update[existsIndex])

               return update

           }

            const newChat: IFloatingChat = {
                conversation,
                isMinimized: false,
                position: prev.length,
            }

            //return [...prev, {conversation, isMinimized: false, position: prev.length}]
            return [newChat, ...prev];
        })
    }

    const  closeFloatingChat = (conversationId: string) => {
        setFloatingChats((prev)=> prev.filter(chats => chats.conversation._id !== conversationId))
    }

    const toggleMinimizeChat = (conversationId: string) => {
        setFloatingChats((prev) =>
            prev.map((chat) =>
                chat.conversation._id === conversationId ? { ...chat, isMinimized: !chat.isMinimized } : chat,
            ),
        )
    }

    const sendMessage = async (newMessage: createMessageInput) =>{

        const res = await postMessage(newMessage);

        if(!res.ok){
            throw new Error("Erreur lors de l'envoi du message");
        }

        return res.json();
    }

    const fetchMessage = async (conversationId: string): Promise<IMessage[]> => {

        const res = await fetchMessages(conversationId);

        if(!res.ok){
            throw new Error("Erreur lors du chargement des messages");
        }

        return res.json();
    }

    console.log(floatingChats)

    return (
        <ChatContext.Provider value={{floatingChats, openFloatingChat, closeFloatingChat, toggleMinimizeChat, sendMessage, fetchMessage}}>
            {children}
        </ChatContext.Provider>
    )

}

export default ChatProvider;*/

"use client"

import { useState, type ReactNode, useCallback} from "react";

import {ChatContext} from "../../context/chatContext.ts";
import {IConversation, IFloatingChat, IMessage} from "../../types/chatContext.types.ts";
import {postMessage, fetchMessages} from "../../apis/messages.ts";
import {createMessageInput} from "../../types/message.types.ts";

function ChatProvider({ children }: { children: ReactNode }) {
    const [floatingChats, setFloatingChats] = useState<IFloatingChat[]>([])

    const openFloatingChat = useCallback((conversation: IConversation) => {
        setFloatingChats((prev) => {
            const existsIndex = prev.findIndex((chats) => chats.conversation._id === conversation._id)

            if (existsIndex !== -1) {
                const updated = [...prev]
                updated[existsIndex] = { ...updated[existsIndex], isMinimized: false }
                return updated
            }

            const newChat: IFloatingChat = {
                conversation,
                isMinimized: false,
                position: prev.length,
            }

            return [newChat, ...prev]
        })
    }, [])

    const closeFloatingChat = useCallback((conversationId: string) => {
        setFloatingChats((prev) => prev.filter((chats) => chats.conversation._id !== conversationId))
    }, [])

    const toggleMinimizeChat = useCallback((conversationId: string) => {
        setFloatingChats((prev) =>
            prev.map((chat) =>
                chat.conversation._id === conversationId ? { ...chat, isMinimized: !chat.isMinimized } : chat,
            ),
        )
    }, [])

    const sendMessage = useCallback(async (newMessage: createMessageInput) => {
        try {
            const response = await postMessage(newMessage)
            return response
        } catch (error) {
            console.error("Erreur lors de l'envoi du message:", error)
            throw error
        }
    }, [])

    const fetchMessage = useCallback(async (conversationId: string): Promise<IMessage[]> => {
        try {
            const response = await fetchMessages(conversationId)
            return response
        } catch (error) {
            console.error("Erreur lors du chargement des messages:", error)
            throw error
        }
    }, [])

    return (
        <ChatContext.Provider
            value={{
                floatingChats,
                openFloatingChat,
                closeFloatingChat,
                toggleMinimizeChat,
                sendMessage,
                fetchMessage,
            }}
        >
            {children}
        </ChatContext.Provider>
    )
}

export default ChatProvider
