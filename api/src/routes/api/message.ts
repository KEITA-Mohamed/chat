
import {Router, Request, Response} from 'express';
import {findMessageConv, createMessage} from "../../queries/messages.queries.js";

const router : Router = Router();



router.post('/', async (req: Request, res: Response) => {

    try{

        const {conversationId, senderId, text} = req.body;

        const message = await createMessage({
            conversationId,
            senderId,
            text,
        });

        if (message) {
            res.status(201).json({
                message: "message crée",
                success: true,
            })
        }

    }catch(error){
        res.status(500).json({message: "erreur du serveur lors de l'envoi du message"})
    }

})

router.get('/:conversationId', async (req: Request, res: Response): Promise<void> => {

    const {conversationId} = req.params;

    if (!conversationId) {
        res.status(400).json({message: 'conversationId absent'});
        return;
    }

    try{

        const messages = await findMessageConv(conversationId);

        if(messages){
            res.status(200).json(messages);
        }else{
            res.status(404).json({message: 'messages non trouvé'});
        }

    }catch(error){
        console.error(error);
        res.status(500).json({message: 'erreur serveur lors la recuperation des messages'});
    }

})


export default router;