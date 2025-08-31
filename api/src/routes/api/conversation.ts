import { Router, Request, Response } from 'express';
import { findOrCreateConversation } from "../../queries/conversations.queries.js";
import mongoose from 'mongoose';

const router: Router = Router();

router.get("/:userId1/:userId2", async (req: Request, res: Response): Promise<void> => {
    const { userId1, userId2 } = req.params;

    if (!userId1 || !userId2) {
        res.status(400).json({ message: 'IDs des utilisateurs manquants' });
        return;
    }

    if (!mongoose.Types.ObjectId.isValid(userId1) || !mongoose.Types.ObjectId.isValid(userId2)) {
        res.status(400).json({ message: 'IDs invalides' });
        return;
    }

    try {
        const conversation = await findOrCreateConversation(userId1, userId2);

        if (conversation) {
            res.status(200).json(conversation);
        } else {
            res.status(404).json({ message: 'Conversation non trouvée' });
        }
    } catch (error) {
        console.error('Erreur lors de la récupération de la conversation:', error);
        res.status(500).json({ message: 'Erreur serveur lors de la récupération de la conversation' });
    }
});

export default router;
