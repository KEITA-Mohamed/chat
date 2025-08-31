
const API_CONVERSATIONS = "/api/conversation";

export async function fetchConversation(userId1: string, userId2: string) {

    try {

        const response = await fetch(`${API_CONVERSATIONS}/${userId1}/${userId2}`, {
            method: "GET",
        });

        const conversation = await response.json();


        if (response.ok) {
            return conversation;
        } else {
            throw new Error('erreur lors de la recuperacion de la conversation');
        }


    } catch (error) {
        console.error('erreur', error);
        throw new Error('erreur lors de la recuperacion de la conversation');
    }
}