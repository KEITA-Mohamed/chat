import type React from "react"

import { useFetchUser } from "../hooks/useUsers.ts"
import { useContext, useEffect, useState, useCallback } from "react"
import { AuthContext } from "../context"
import { ChatContext } from "../context/chatContext.ts"
import { Card, CardContent, CardHeader } from "./ui/card.tsx"
import { Button } from "./ui/button.tsx"
import { Input } from "./ui/input.tsx"
import { Minus, Send, X } from "lucide-react"
import type { IConversation } from "../types/chatContext.types.ts"
import type { IMessage } from "../types/chatContext.types.ts"
import type { createMessageInput } from "../types/message.types.ts"

interface FloatingChatWindowProps {
    conversation: IConversation
    isMinimized: boolean
    onMinimizeToggle: (conversationId: string) => void
    onClose: (conversationId: string) => void
}

export default function FloatingChatWindow({
                                               conversation,
                                               onClose,
                                               isMinimized,
                                               onMinimizeToggle,
                                           }: FloatingChatWindowProps) {
    const { user: currentUser } = useContext(AuthContext)
    const { fetchMessage, sendMessage } = useContext(ChatContext)

    const participantId = conversation.participants.find((p) => p !== currentUser?._id)
    const { user: contact } = useFetchUser(participantId)

    const [messages, setMessages] = useState<IMessage[]>([])
    const [messageText, setMessageText] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    // Mémoriser la fonction de chargement des messages
    const loadMessages = useCallback(async () => {
        if (!conversation._id) return

        setLoading(true)
        setError(null)

        try {
            const data = await fetchMessage(conversation._id)
            setMessages(data)
        } catch (error) {
            console.error("Erreur lors du chargement des messages:", error)
            setError("Impossible de charger les messages")
        } finally {
            setLoading(false)
        }
    }, [conversation._id, fetchMessage])

    // Charger les messages quand la fenêtre n'est pas minimisée
    useEffect(() => {
        if (!isMinimized) {
            loadMessages()
        }
    }, [isMinimized, loadMessages])

    const handleSendMessage = async () => {
        if (!messageText.trim() || !currentUser) return

        const newMessage: createMessageInput = {
            conversationId: conversation._id,
            senderId: currentUser._id,
            text: messageText,
        }

        try {
            await sendMessage(newMessage)

            // Ajouter le message optimiste à l'interface
            const optimisticMessage: IMessage = {
                id: Date.now().toString(),
                conversationId: conversation._id,
                senderId: currentUser._id,
                text: messageText,
                readBy: [],
                attachments: [],
                timestamp: new Date(),
                updatedAt: new Date(),
            }

            setMessages((prev) => [...prev, optimisticMessage])
            setMessageText("")

            // Recharger les messages pour avoir la version serveur
            setTimeout(() => loadMessages(), 500)
        } catch (error) {
            console.error("Erreur lors de l'envoi:", error)
            setError("Impossible d'envoyer le message")
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            handleSendMessage()
        }
    }

    return (
        <Card
            className={`z-50 w-80 bg-white shadow-lg transition-all duration-300 ${
                isMinimized ? "max-h-12 overflow-hidden" : "max-h-96"
            }`}
        >
            <CardHeader
                className="border-b cursor-pointer hover:bg-gray-50"
                onClick={() => onMinimizeToggle(conversation._id)}
            >
                <div className="flex items-center justify-between">
                    <div className="text-sm font-medium truncate">{contact?.username || "Chargement..."}</div>
                    <div className="flex gap-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={(e) => {
                                e.stopPropagation()
                                onMinimizeToggle(conversation._id)
                            }}
                        >
                            <Minus className="h-3 w-3" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={(e) => {
                                e.stopPropagation()
                                onClose(conversation._id)
                            }}
                        >
                            <X className="h-3 w-3" />
                        </Button>
                    </div>
                </div>
            </CardHeader>

            {!isMinimized && (
                <CardContent className="h-80 p-0 flex flex-col flex-grow overflow-hidden">
                    <div className="flex-1 overflow-y-auto p-3 space-y-2">
                        {loading && <div className="text-center text-gray-500 text-sm">Chargement des messages...</div>}

                        {error && (
                            <div className="text-center text-red-500 text-sm">
                                {error}
                                <Button variant="ghost" size="sm" onClick={loadMessages} className="ml-2">
                                    Réessayer
                                </Button>
                            </div>
                        )}

                        {!loading && !error && messages.length === 0 && (
                            <div className="text-center text-gray-500 text-sm">Aucun message</div>
                        )}

                        {messages.map((msg, i) => (
                            <div
                                key={msg.id || i}
                                className={`text-sm p-2 rounded-lg max-w-[80%]   ${
                                    msg.senderId === currentUser?._id ? "bg-blue-100 self-end ml-auto" : "bg-gray-100 self-start mr-auto"
                                }`}
                            >
                                {msg.text}
                            </div>
                        ))}
                    </div>

                    <div className="p-3 border-t">
                        <div className="flex gap-2">
                            <Input
                                placeholder="Tapez votre message..."
                                className="flex-1 text-sm"
                                value={messageText}
                                onChange={(e) => setMessageText(e.target.value)}
                                onKeyDown={handleKeyDown}
                                disabled={loading}
                            />
                            <Button size="sm" onClick={handleSendMessage} disabled={!messageText.trim() || loading}>
                                <Send className="h-3 w-3" />
                            </Button>
                        </div>
                    </div>
                </CardContent>
            )}
        </Card>
    )
}

