import mongoose from "mongoose"

import {User, Participation, Message, Conversation} from "./models/index.ts";


// Connexion à MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(
            "mongodb+srv://mohamed:1234@cluster0.x08si.mongodb.net/chat?retryWrites=true&w=majority&appName=Cluster0",
        )
        console.log("✅ Connexion MongoDB réussie")
    } catch (error) {
        console.error("❌ Erreur de connexion MongoDB:", error)
        process.exit(1)
    }
}

// Nettoyer la base de données
const cleanDatabase = async () => {
    try {
        await User.deleteMany({})
        await Conversation.deleteMany({})
        await Message.deleteMany({})
        await Participation.deleteMany({})
        console.log("🧹 Base de données nettoyée")
    } catch (error) {
        console.error("❌ Erreur lors du nettoyage:", error)
    }
}

// Créer des utilisateurs
const createUsers = async () => {
    try {
        const users = [
            {
                username: "marie_dubois",
                email: "marie.dubois@email.com",
                password: await User.hashPassword("password123"),
                avatarUrl: "/images/avatars/marie.jpg",
                status: "online",
            },
            {
                username: "pierre_martin",
                email: "pierre.martin@email.com",
                password: await User.hashPassword("password123"),
                avatarUrl: "/images/avatars/pierre.jpg",
                status: "offline",
                lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000), // Il y a 2 heures
            },
            {
                username: "sophie_laurent",
                email: "sophie.laurent@email.com",
                password: await User.hashPassword("password123"),
                avatarUrl: "/images/avatars/sophie.jpg",
                status: "online",
            },
            {
                username: "thomas_bernard",
                email: "thomas.bernard@email.com",
                password: await User.hashPassword("password123"),
                avatarUrl: "/images/avatars/thomas.jpg",
                status: "away",
                lastSeen: new Date(Date.now() - 30 * 60 * 1000), // Il y a 30 minutes
            },
            {
                username: "julie_moreau",
                email: "julie.moreau@email.com",
                password: await User.hashPassword("password123"),
                avatarUrl: "/images/avatars/julie.jpg",
                status: "online",
            },
        ]

        const createdUsers = await User.insertMany(users)
        console.log(`👥 ${createdUsers.length} utilisateurs créés`)
        return createdUsers
    } catch (error) {
        console.error("❌ Erreur lors de la création des utilisateurs:", error)
        return []
    }
}

// Créer des conversations privées
const createPrivateConversations = async (users: any) => {
    try {
        const conversations = []

        // Conversation entre Marie et Pierre
        const conv1 = new Conversation({
            type: "private",
            participations: [users[0]._id, users[1]._id],
            createdBy: users[0]._id,
            lastMessage: {
                senderId: users[1]._id,
                text: "Merci pour ton aide sur le projet !",
                timestamp: new Date(Date.now() - 30 * 60 * 1000),
            },
        })

        // Conversation entre Marie et Sophie
        const conv2 = new Conversation({
            type: "private",
            participations: [users[0]._id, users[2]._id],
            createdBy: users[0]._id,
            lastMessage: {
                senderId: users[2]._id,
                text: "On se voit demain pour le café ?",
                timestamp: new Date(Date.now() - 15 * 60 * 1000),
            },
        })

        // Conversation entre Thomas et Julie
        const conv3 = new Conversation({
            type: "private",
            participations: [users[3]._id, users[4]._id],
            createdBy: users[3]._id,
            lastMessage: {
                senderId: users[4]._id,
                text: "Super idée pour le nouveau design !",
                timestamp: new Date(Date.now() - 5 * 60 * 1000),
            },
        })

        conversations.push(conv1, conv2, conv3)
        const savedConversations = await Conversation.insertMany(conversations)
        console.log(`💬 ${savedConversations.length} conversations privées créées`)
        return savedConversations
    } catch (error) {
        console.error("❌ Erreur lors de la création des conversations privées:", error)
        return []
    }
}

// Créer des conversations de groupe
const createGroupConversations = async (users: any) => {
    try {
        const groupConversations = []

        // Groupe de travail
        const workGroup = new Conversation({
            type: "group",
            title: "Équipe Projet Alpha",
            participations: [users[0]._id, users[1]._id, users[2]._id, users[3]._id],
            adminIds: [users[0]._id],
            createdBy: users[0]._id,
            lastMessage: {
                senderId: users[1]._id,
                text: "La réunion est reportée à 15h",
                timestamp: new Date(Date.now() - 10 * 60 * 1000),
            },
        })

        // Groupe d'amis
        const friendsGroup = new Conversation({
            type: "group",
            title: "Les Copains 🎉",
            participations: [users[0]._id, users[2]._id, users[4]._id],
            adminIds: [users[2]._id],
            createdBy: users[2]._id,
            lastMessage: {
                senderId: users[4]._id,
                text: "Qui vient au cinéma ce soir ?",
                timestamp: new Date(Date.now() - 2 * 60 * 1000),
            },
        })

        groupConversations.push(workGroup, friendsGroup)
        const savedGroupConversations = await Conversation.insertMany(groupConversations)
        console.log(`👥 ${savedGroupConversations.length} conversations de groupe créées`)
        return savedGroupConversations
    } catch (error) {
        console.error("❌ Erreur lors de la création des conversations de groupe:", error)
        return []
    }
}

// Créer des participations
const createParticipations = async (conversations: any) => {
    try {
        const participations = []

        for (const conversation of conversations) {
            for (const participationId of conversation.participations) {
                const isAdmin = conversation.adminIds && conversation.adminIds.includes(participationId)

                participations.push({
                    conversationId: conversation._id,
                    userId: participationId,
                    role: isAdmin ? "admin" : "member",
                    joinedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), // Rejoint dans les 7 derniers jours
                })
            }
        }

        const savedParticipations = await Participation.insertMany(participations)
        console.log(`🤝 ${savedParticipations.length} participations créés`)
        return savedParticipations
    } catch (error) {
        console.error("❌ Erreur lors de la création des participations:", error)
        return []
    }
}

// Créer des messages
const createMessages = async (conversations: any, users:any) => {
    try {
        const messages = []

        // Messages pour la première conversation (Marie et Pierre)
        if (conversations[0]) {
            messages.push(
                {
                    conversationId: conversations[0]._id,
                    senderId: users[0]._id, // Marie
                    text: "Salut Pierre ! Comment avance le projet ?",
                    readBy: [users[0]._id, users[1]._id],
                    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
                },
                {
                    conversationId: conversations[0]._id,
                    senderId: users[1]._id, // Pierre
                    text: "Ça avance bien ! J'ai terminé la partie backend",
                    readBy: [users[0]._id, users[1]._id],
                    createdAt: new Date(Date.now() - 90 * 60 * 1000),
                },
                {
                    conversationId: conversations[0]._id,
                    senderId: users[0]._id, // Marie
                    text: "Parfait ! Je peux commencer l'intégration alors",
                    readBy: [users[0]._id, users[1]._id],
                    createdAt: new Date(Date.now() - 60 * 60 * 1000),
                },
                {
                    conversationId: conversations[0]._id,
                    senderId: users[1]._id, // Pierre
                    text: "Merci pour ton aide sur le projet !",
                    readBy: [users[1]._id], // Pas encore lu par Marie
                    createdAt: new Date(Date.now() - 30 * 60 * 1000),
                },
            )
        }

        // Messages pour la deuxième conversation (Marie et Sophie)
        if (conversations[1]) {
            messages.push(
                {
                    conversationId: conversations[1]._id,
                    senderId: users[0]._id, // Marie
                    text: "Coucou Sophie ! Tu es libre cette semaine ?",
                    readBy: [users[0]._id, users[2]._id],
                    createdAt: new Date(Date.now() - 45 * 60 * 1000),
                },
                {
                    conversationId: conversations[1]._id,
                    senderId: users[2]._id, // Sophie
                    text: "Salut ! Oui je suis dispo mercredi et jeudi",
                    readBy: [users[0]._id, users[2]._id],
                    createdAt: new Date(Date.now() - 30 * 60 * 1000),
                },
                {
                    conversationId: conversations[1]._id,
                    senderId: users[2]._id, // Sophie
                    text: "On se voit demain pour le café ?",
                    readBy: [users[2]._id], // Pas encore lu par Marie
                    createdAt: new Date(Date.now() - 15 * 60 * 1000),
                },
            )
        }

        // Messages pour le groupe de travail
        if (conversations[3]) {
            // Premier groupe
            messages.push(
                {
                    conversationId: conversations[3]._id,
                    senderId: users[0]._id, // Marie
                    text: "Bonjour l'équipe ! Réunion à 14h aujourd'hui",
                    readBy: [users[0]._id, users[1]._id, users[2]._id],
                    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
                },
                {
                    conversationId: conversations[3]._id,
                    senderId: users[2]._id, // Sophie
                    text: "Parfait, je serai là !",
                    readBy: [users[0]._id, users[2]._id, users[3]._id],
                    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
                },
                {
                    conversationId: conversations[3]._id,
                    senderId: users[1]._id, // Pierre
                    text: "La réunion est reportée à 15h",
                    readBy: [users[1]._id],
                    createdAt: new Date(Date.now() - 10 * 60 * 1000),
                },
            )
        }

        // Messages avec pièces jointes
        if (conversations[4]) {
            // Groupe d'amis
            messages.push(
                {
                    conversationId: conversations[4]._id,
                    senderId: users[2]._id, // Sophie
                    text: "Regardez cette photo de nos dernières vacances !",
                    attachments: [
                        {
                            type: "image",
                            url: "/uploads/images/vacances-2024.jpg",
                        },
                    ],
                    readBy: [users[0]._id, users[2]._id, users[4]._id],
                    createdAt: new Date(Date.now() - 60 * 60 * 1000),
                },
                {
                    conversationId: conversations[4]._id,
                    senderId: users[4]._id, // Julie
                    text: "Qui vient au cinéma ce soir ?",
                    readBy: [users[4]._id],
                    createdAt: new Date(Date.now() - 2 * 60 * 1000),
                },
            )
        }

        const savedMessages = await Message.insertMany(messages)
        console.log(`📨 ${savedMessages.length} messages créés`)
        return savedMessages
    } catch (error) {
        console.error("❌ Erreur lors de la création des messages:", error)
        return []
    }
}

// Mettre à jour les relations following
const updateFollowingRelations = async (users: any) => {
    try {
        // Marie suit Sophie et Pierre
        await User.findByIdAndUpdate(users[0]._id, {
            following: [users[1]._id, users[2]._id],
        })

        // Sophie suit Marie et Julie
        await User.findByIdAndUpdate(users[2]._id, {
            following: [users[0]._id, users[4]._id],
        })

        // Pierre suit Marie
        await User.findByIdAndUpdate(users[1]._id, {
            following: [users[0]._id],
        })

        console.log("👥 Relations de suivi mises à jour")
    } catch (error) {
        console.error("❌ Erreur lors de la mise à jour des relations:", error)
    }
}

// Fonction principale
const seedDatabase = async () => {
    try {
        console.log("🚀 Début du seeding de la base de données...\n")

        await connectDB()
        await cleanDatabase()

        const users = await createUsers()
        if (users.length === 0) return

        const privateConversations = await createPrivateConversations(users)
        const groupConversations = await createGroupConversations(users)
        const allConversations = [...privateConversations, ...groupConversations]

        await createParticipations(allConversations)
        await createMessages(allConversations, users)
        await updateFollowingRelations(users)

        console.log("\n✅ Seeding terminé avec succès !")
        console.log("\n📊 Résumé:")
        console.log(`   - ${users.length} utilisateurs`)
        console.log(`   - ${allConversations.length} conversations`)
        console.log(`   - ${privateConversations.length} conversations privées`)
        console.log(`   - ${groupConversations.length} conversations de groupe`)

        // Afficher les informations de connexion
        console.log("\n🔐 Informations de connexion:")
        console.log("   Email: marie.dubois@email.com | Mot de passe: password123")
        console.log("   Email: pierre.martin@email.com | Mot de passe: password123")
        console.log("   Email: sophie.laurent@email.com | Mot de passe: password123")
    } catch (error) {
        console.error("❌ Erreur générale:", error)
    } finally {
        await mongoose.disconnect()
        console.log("\n🔌 Connexion MongoDB fermée")
        process.exit(0)
    }
}

// Exécuter le script
seedDatabase()
