/*import {createMessageInput} from "../types/message.types.ts";


const API_MESSAGES = "/api/message";

export async function postMessage(newMessage: createMessageInput) {

    try{

        const response = await fetch(`${API_MESSAGES}`, {
            method: "POST",
            headers:{
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newMessage),
        });

        const message = await response.json();
        if(response.ok){
            return message;
        }else{
            throw new Error("Eurreur lors de l'envoi du message");
        }


    }catch(erreur){
        throw new Error("Erreur lors de l'envoi du message coté serveur");
    }
}
export async function fetchMessages(conversationId: string) {

    try{

        const response = await fetch(`${API_MESSAGES}/${conversationId}`, {
            method: "GET",
        });

        const messages = await response.json();

        if(response.ok) {
            return messages;
        }else{
            throw new Error("Erreur lors de la recuperation des messages");
        }

    }catch(error){
        throw new Error("Erreur lors de la recuperation des messages");
    }
}*/

import type { createMessageInput } from "../types/message.types.ts"

const API_MESSAGES = "/api/message"

export async function postMessage(newMessage: createMessageInput) {
    try {
        const response = await fetch(`${API_MESSAGES}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newMessage),
        })

        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`)
        }

        return await response.json()
    } catch (error) {
        console.error("Erreur lors de l'envoi du message:", error)
        throw new Error("Erreur lors de l'envoi du message côté serveur")
    }
}

export async function fetchMessages(conversationId: string) {
    try {
        const response = await fetch(`${API_MESSAGES}/${conversationId}`, {
            method: "GET",
        })

        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`)
        }

        return await response.json()
    } catch (error) {
        console.error("Erreur lors de la récupération des messages:", error)
        throw new Error("Erreur lors de la récupération des messages")
    }
}
