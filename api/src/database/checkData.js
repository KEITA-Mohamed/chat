import mongoose from "mongoose"
import UserModel from "../models/User.js"
import ConversationModel from "../models/Conversation.js"
import MessageModel from "../models/Message.js"
import ParticipantModel from "../models/Participant.js"


// Script pour vérifier les données créées
const checkData = async () => {
    try {
        await mongoose.connect(
            "mongodb+srv://mohamed:1234@cluster0.x08si.mongodb.net/chat?retryWrites=true&w=majority&appName=Cluster0",
        )
        console.log("✅ Connexion MongoDB réussie\n")

        // Vérifier les utilisateurs
        const users = await UserModel.find({}).select("username email status")
        console.log("👥 UTILISATEURS:")
        users.forEach((user) => {
            console.log(`   - ${user.username} (${user.email}) - ${user.status}`)
        })

        // Vérifier les conversations
        const conversations = await ConversationModel.find({})
            .populate("participants", "username")
            .populate("createdBy", "username")

        console.log("\n💬 CONVERSATIONS:")
        conversations.forEach((conv) => {
            const participantNames = conv.participants.map((p) => p.username).join(", ")
            console.log(`   - ${conv.type === "group" ? conv.title : "Conversation privée"}`)
            console.log(`     Participants: ${participantNames}`)
            console.log(`     Créée par: ${conv.createdBy.username}`)
            if (conv.lastMessage) {
                console.log(`     Dernier message: "${conv.lastMessage.text}"`)
            }
            console.log("")
        })

        // Vérifier les messages
        const messageCount = await MessageModel.countDocuments()
        console.log(`📨 MESSAGES: ${messageCount} messages au total\n`)

        // Vérifier les participants
        const participantCount = await ParticipantModel.countDocuments()
        console.log(`🤝 PARTICIPANTS: ${participantCount} relations participant-conversation\n`)

        // Exemple de conversation avec messages
        const conversationWithMessages = await ConversationModel.findOne({ type: "private" }).populate(
            "participants",
            "username",
        )

        if (conversationWithMessages) {
            const messages = await MessageModel.find({
                conversationId: conversationWithMessages._id,
            })
                .populate("senderId", "username")
                .sort({ createdAt: 1 })

            console.log("💬 EXEMPLE DE CONVERSATION:")
            console.log(`   Entre: ${conversationWithMessages.participants.map((p) => p.username).join(" et ")}`)
            console.log("   Messages:")
            messages.forEach((msg) => {
                const time = msg.createdAt.toLocaleTimeString("fr-FR", {
                    hour: "2-digit",
                    minute: "2-digit",
                })
                console.log(`     [${time}] ${msg.senderId.username}: ${msg.text}`)
            })
        }
    } catch (error) {
        console.error("❌ Erreur:", error)
    } finally {
        await mongoose.disconnect()
        console.log("\n🔌 Connexion fermée")
        process.exit(0)
    }
}

checkData()
