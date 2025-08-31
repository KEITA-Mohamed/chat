import {fetchConversation} from "../apis/conversations.ts";
import {useState, useEffect} from "react";
import {IConversation} from "../types/chatContext.types.ts";

export const useConversation = (userId1: string | undefined, userId2: string | undefined) => {

    const [conversation, setConversation] = useState<IConversation | null>(null);

    useEffect(()=>{

        if(!userId1 || !userId2) return

        const getConversation = async () => {

            try {
                const conversationData = await fetchConversation(userId1, userId2);
                console.log("Fetched conversation:", conversationData);
                setConversation(conversationData);
            } catch (error) {
                console.error("Erreur lors de la récupération de la conversation :", error);
            }



        }

        getConversation();

    }, [userId1, userId2])

    return conversation;
}